package com.hong.blogbackend.controller;

import com.hong.blogbackend.service.AuthService;
import com.hong.blogbackend.service.VerificationService;
import com.hong.blogbackend.dto.*;
import com.hong.blogbackend.dto.CheckAvailabilityRequest;
import com.hong.blogbackend.common.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

/**
 * 认证控制器
 * 处理用户注册、登录、验证码等认证相关API
 */
@Slf4j
@RestController
@RequestMapping("/api/auth")
@Validated
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @Autowired
    private VerificationService verificationService;
    
    /**
     * 发送邮箱验证码
     * 
     * @param request 发送验证码请求
     * @return 发送结果
     */
    @PostMapping("/send-code")
    public ApiResponse<String> sendCode(@Valid @RequestBody SendCodeRequest request) {
        log.info("发送验证码请求: email={}, type={}", request.getEmail(), request.getType());
        return verificationService.sendCode(request);
    }
    
    /**
     * 用户注册
     * 
     * @param request 注册请求
     * @return 注册结果（包含JWT Token和用户信息）
     */
    @PostMapping("/register")
    public ApiResponse<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        log.info("用户注册请求: username={}, email={}", request.getUsername(), request.getEmail());
        return authService.register(request);
    }
    
    /**
     * 用户登录
     * 
     * @param request 登录请求
     * @return 登录结果（包含JWT Token和用户信息）
     */
    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        log.info("用户登录请求: account={}", request.getAccount());
        return authService.login(request);
    }
    
    /**
     * 获取当前用户信息
     * 
     * @param authentication 认证信息（由JWT过滤器设置）
     * @return 用户信息
     */
    @GetMapping("/profile")
    public ApiResponse<UserInfoDTO> getCurrentUser(Authentication authentication) {
        if (authentication == null || authentication.getPrincipal() == null) {
            return ApiResponse.error("用户未登录");
        }
        
        Long userId = (Long) authentication.getPrincipal();
        log.info("获取用户信息请求: userId={}", userId);
        return authService.getCurrentUser(userId);
    }
    
    /**
     * 更新用户信息
     * 
     * @param userInfo 用户信息
     * @param authentication 认证信息
     * @return 更新结果
     */
    @PutMapping("/profile")
    public ApiResponse<UserInfoDTO> updateUserInfo(
        @Valid @RequestBody UserInfoDTO userInfo,
        Authentication authentication
    ) {
        if (authentication == null || authentication.getPrincipal() == null) {
            return ApiResponse.error("用户未登录");
        }
        
        Long userId = (Long) authentication.getPrincipal();
        log.info("更新用户信息请求: userId={}", userId);
        return authService.updateUserInfo(userId, userInfo);
    }
    
    /**
     * 检查用户名是否可用
     * 
     * @param username 用户名
     * @return 是否可用
     */
    @GetMapping("/check-username")
    public ApiResponse<Boolean> checkUsernameAvailable(@RequestParam String username) {
        log.info("检查用户名可用性: username={}", username);
        return authService.checkUsernameAvailable(username);
    }
    
    /**
     * 检查邮箱是否可用
     * 
     * @param email 邮箱
     * @return 是否可用
     */
    @GetMapping("/check-email")
    public ApiResponse<Boolean> checkEmailAvailable(@RequestParam String email) {
        log.info("检查邮箱可用性: email={}", email);
        return authService.checkEmailAvailable(email);
    }
    
    /**
     * 检查用户名和邮箱是否可用
     * 
     * @param username 用户名
     * @param email 邮箱
     * @return 检查结果
     */
    @PostMapping("/check-availability")
    public ApiResponse<String> checkAvailability(@Valid @RequestBody CheckAvailabilityRequest request) {
        log.info("检查用户名和邮箱可用性: username={}, email={}", request.getUsername(), request.getEmail());
        return authService.checkAvailability(request);
    }
    
    /**
     * 用户退出登录
     * 
     * @param authentication 认证信息
     * @return 退出结果
     */
    @PostMapping("/logout")
    public ApiResponse<String> logout(Authentication authentication) {
        if (authentication != null && authentication.getPrincipal() != null) {
            Long userId = (Long) authentication.getPrincipal();
            log.info("用户退出登录: userId={}", userId);
        }
        
        // 由于使用JWT，服务端不需要维护会话状态
        // 退出登录主要由前端处理（删除Token）
        return ApiResponse.success("退出登录成功");
    }
    
    /**
     * 刷新Token（扩展功能）
     * 
     * @param authentication 认证信息
     * @return 新的Token
     */
    @PostMapping("/refresh")
    public ApiResponse<String> refreshToken(Authentication authentication) {
        if (authentication == null || authentication.getPrincipal() == null) {
            return ApiResponse.error("用户未登录");
        }
        
        Long userId = (Long) authentication.getPrincipal();
        log.info("刷新Token请求: userId={}", userId);
        
        // 获取用户信息并生成新Token
        ApiResponse<UserInfoDTO> userResult = authService.getCurrentUser(userId);
        if (!userResult.isSuccess()) {
            return ApiResponse.error("用户信息获取失败");
        }
        
        // 这里可以实现Token刷新逻辑
        // 暂时返回提示信息
        return ApiResponse.success("Token刷新功能待实现");
    }
    
    /**
     * 全局异常处理
     */
    @ExceptionHandler(Exception.class)
    public ApiResponse<String> handleException(Exception e) {
        log.error("认证控制器异常: {}", e.getMessage(), e);
        return ApiResponse.error("服务器内部错误");
    }
} 