package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.service.AuthService;
import com.hong.blogbackend.service.VerificationService;
import com.hong.blogbackend.dto.*;
import com.hong.blogbackend.dto.CheckAvailabilityRequest;
import com.hong.blogbackend.entity.FrontendUser;
import com.hong.blogbackend.mapper.FrontendUserMapper;
import com.hong.blogbackend.common.ApiResponse;
import com.hong.blogbackend.util.JwtUtil;
import com.hong.blogbackend.util.PasswordUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;

/**
 * 认证服务实现类
 */
@Slf4j
@Service
public class AuthServiceImpl implements AuthService {
    
    @Autowired
    private FrontendUserMapper userMapper;
    
    @Autowired
    private VerificationService verificationService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    /**
     * 注册用户
     * @param request 注册请求
     * @return 注册结果
     */
    @Override
    @Transactional
    public ApiResponse<AuthResponse> register(RegisterRequest request) {
        // 1. 验证请求参数
        ApiResponse<String> validationResult = validateRegisterRequest(request);
        if (!validationResult.isSuccess()) {
            return ApiResponse.error(validationResult.getMessage());
        }
        
        // 2. 验证验证码
        ApiResponse<Boolean> codeVerifyResult = verificationService.verifyCode(
            request.getEmail(), request.getCode(), "REGISTER");
        if (!codeVerifyResult.isSuccess()) {
            return ApiResponse.error(codeVerifyResult.getMessage());
        }
        
        // 3. 检查用户名和邮箱是否已存在
        if (userMapper.countByUsername(request.getUsername()) > 0) {
            return ApiResponse.error("用户名已被使用");
        }
        if (userMapper.countByEmail(request.getEmail()) > 0) {
            return ApiResponse.error("邮箱已被注册");
        }
        
        // 4. 创建新用户
        FrontendUser user = new FrontendUser();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(PasswordUtil.encode(request.getPassword()));
        user.setStatus(1);
        user.setCreatedTime(LocalDateTime.now());
        
        try {
            userMapper.insert(user);
            
            // 5. 生成JWT Token
            String token = jwtUtil.generateToken(user.getId(), "frontend_user");
            
            // 6. 构建响应
            UserInfoDTO userInfo = convertToUserInfoDTO(user);
            AuthResponse authResponse = new AuthResponse(token, userInfo);
            
            log.info("用户注册成功: username={}, email={}", user.getUsername(), user.getEmail());
            return ApiResponse.success(authResponse);
            
        } catch (Exception e) {
            log.error("用户注册失败: username={}, email={}, error={}", 
                request.getUsername(), request.getEmail(), e.getMessage());
            return ApiResponse.error("注册失败，请稍后重试");
        }
    }
    
    /**
     * 登录
     * @param request 登录请求
     * @return 登录结果
     */
    @Override
    @Transactional
    public ApiResponse<AuthResponse> login(LoginRequest request) {
        // 1. 验证请求参数
        if (!StringUtils.hasText(request.getAccount()) || !StringUtils.hasText(request.getPassword())) {
            return ApiResponse.error("账号和密码不能为空");
        }
        
        // 2. 查询用户
        FrontendUser user = userMapper.findByUsernameOrEmail(request.getAccount());
        if (user == null) {
            return ApiResponse.error("账号不存在");
        }
        
        if (user.getStatus() != 1) {
            return ApiResponse.error("账号已被禁用");
        }
        
        // 3. 验证密码
        if (!PasswordUtil.matches(request.getPassword(), user.getPassword())) {
            return ApiResponse.error("密码错误");
        }
        
        // 4. 更新最后登录时间
        userMapper.updateLastLoginTime(user.getId());
        
        // 5. 生成JWT Token
        String token = jwtUtil.generateToken(user.getId(), "frontend_user");
        
        // 6. 构建响应
        UserInfoDTO userInfo = convertToUserInfoDTO(user);
        AuthResponse authResponse = new AuthResponse(token, userInfo);
        
        log.info("用户登录成功: username={}, email={}", user.getUsername(), user.getEmail());
        return ApiResponse.success(authResponse);
    }
    
    /**
     * 获取当前用户
     * @param userId 用户ID
     * @return 当前用户
     */
    @Override
    public ApiResponse<UserInfoDTO> getCurrentUser(Long userId) {
        if (userId == null) {
            return ApiResponse.error("用户ID不能为空");
        }
        
        FrontendUser user = userMapper.findById(userId);
        if (user == null) {
            return ApiResponse.error("用户不存在");
        }
        
        UserInfoDTO userInfo = convertToUserInfoDTO(user);
        return ApiResponse.success(userInfo);
    }
    
    /**
     * 更新用户信息
     * @param userId 用户ID
     * @param userInfo 用户信息
     * @return 更新结果
     */
    @Override
    @Transactional
    public ApiResponse<UserInfoDTO> updateUserInfo(Long userId, UserInfoDTO userInfo) {
        if (userId == null) {
            return ApiResponse.error("用户ID不能为空");
        }
        
        FrontendUser existingUser = userMapper.findById(userId);
        if (existingUser == null) {
            return ApiResponse.error("用户不存在");
        }
        
        // 更新用户信息
        FrontendUser updateUser = new FrontendUser();
        updateUser.setId(userId);
        updateUser.setAvatarUrl(userInfo.getAvatarUrl());
        updateUser.setBio(userInfo.getBio());
        updateUser.setWebsite(userInfo.getWebsite());
        
        try {
            userMapper.updateById(updateUser);
            
            // 返回更新后的用户信息
            FrontendUser updatedUser = userMapper.findById(userId);
            UserInfoDTO updatedUserInfo = convertToUserInfoDTO(updatedUser);
            
            log.info("用户信息更新成功: userId={}", userId);
            return ApiResponse.success(updatedUserInfo);
            
        } catch (Exception e) {
            log.error("用户信息更新失败: userId={}, error={}", userId, e.getMessage());
            return ApiResponse.error("更新失败，请稍后重试");
        }
    }
    
    /**
     * 检查用户名是否可用
     * @param username 用户名
     * @return 检查结果
     */
    @Override
    public ApiResponse<Boolean> checkUsernameAvailable(String username) {
        if (!StringUtils.hasText(username)) {
            return ApiResponse.error("用户名不能为空");
        }
        
        if (username.length() < 3 || username.length() > 20) {
            return ApiResponse.error("用户名长度必须在3-20位之间");
        }
        
        boolean available = userMapper.countByUsername(username) == 0;
        return ApiResponse.success(available);
    }
    
    /**
     * 检查邮箱是否可用
     * @param email 邮箱
     * @return 检查结果
     */
    @Override
    public ApiResponse<Boolean> checkEmailAvailable(String email) {
        if (!StringUtils.hasText(email)) {
            return ApiResponse.error("邮箱不能为空");
        }
        
        // 简单的邮箱格式验证
        if (!email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {
            return ApiResponse.error("邮箱格式不正确");
        }
        
        boolean available = userMapper.countByEmail(email) == 0;
        return ApiResponse.success(available);
    }
    
    /**
     * 检查用户名和邮箱是否可用
     * @param request 检查请求
     * @return 检查结果
     */
    @Override
    public ApiResponse<String> checkAvailability(CheckAvailabilityRequest request) {
        if (request == null) {
            return ApiResponse.error("请求参数不能为空");
        }
        
        String username = request.getUsername();
        String email = request.getEmail();
        
        // 1. 检查用户名
        if (!StringUtils.hasText(username)) {
            return ApiResponse.error("用户名不能为空");
        }
        
        if (username.length() < 3 || username.length() > 20) {
            return ApiResponse.error("用户名长度必须在3-20位之间");
        }
        
        if (!username.matches("^[a-zA-Z0-9_\\u4e00-\\u9fa5]+$")) {
            return ApiResponse.error("用户名只能包含字母、数字、下划线或中文");
        }
        
        if (userMapper.countByUsername(username) > 0) {
            return ApiResponse.error("用户名已被使用");
        }
        
        // 2. 检查邮箱
        if (!StringUtils.hasText(email)) {
            return ApiResponse.error("邮箱不能为空");
        }
        
        if (!email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {
            return ApiResponse.error("邮箱格式不正确");
        }
        
        if (userMapper.countByEmail(email) > 0) {
            return ApiResponse.error("邮箱已被注册");
        }
        
        log.info("用户名和邮箱可用性检查通过: username={}, email={}", username, email);
        return ApiResponse.success("用户名和邮箱均可使用");
    }
    
    /**
     * 验证注册请求参数
     * @param request 注册请求
     * @return 验证结果
     */
    private ApiResponse<String> validateRegisterRequest(RegisterRequest request) {
        if (!StringUtils.hasText(request.getUsername())) {
            return ApiResponse.error("用户名不能为空");
        }
        
        if (request.getUsername().length() < 3 || request.getUsername().length() > 20) {
            return ApiResponse.error("用户名长度必须在3-20位之间");
        }
        
        if (!StringUtils.hasText(request.getEmail())) {
            return ApiResponse.error("邮箱不能为空");
        }
        
        if (!request.getEmail().matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {
            return ApiResponse.error("邮箱格式不正确");
        }
        
        if (!StringUtils.hasText(request.getPassword())) {
            return ApiResponse.error("密码不能为空");
        }
        
        if (!PasswordUtil.isStrongPassword(request.getPassword())) {
            return ApiResponse.error("密码强度不够：" + PasswordUtil.getPasswordStrengthDescription(request.getPassword()));
        }
        
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return ApiResponse.error("两次输入的密码不一致");
        }
        
        if (!StringUtils.hasText(request.getCode()) || request.getCode().length() != 6) {
            return ApiResponse.error("验证码格式不正确");
        }
        
        return ApiResponse.success("验证通过");
    }
    
    /**
     * 转换为用户信息DTO
     * @param user 用户实体
     * @return 用户信息DTO
     */
    private UserInfoDTO convertToUserInfoDTO(FrontendUser user) {
        UserInfoDTO dto = new UserInfoDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setAvatarUrl(user.getAvatarUrl());
        dto.setBio(user.getBio());
        dto.setWebsite(user.getWebsite());
        dto.setCreatedTime(user.getCreatedTime());
        dto.setLastLoginTime(user.getLastLoginTime());
        return dto;
    }
} 