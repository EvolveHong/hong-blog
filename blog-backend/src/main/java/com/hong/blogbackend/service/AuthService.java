package com.hong.blogbackend.service;

import com.hong.blogbackend.dto.*;
import com.hong.blogbackend.dto.CheckAvailabilityRequest;
import com.hong.blogbackend.common.ApiResponse;

/**
 * 认证服务接口
 */
public interface AuthService {
    
    /**
     * 用户注册
     * 
     * @param request 注册请求
     * @return 认证响应
     */
    ApiResponse<AuthResponse> register(RegisterRequest request);
    
    /**
     * 用户登录
     * 
     * @param request 登录请求
     * @return 认证响应
     */
    ApiResponse<AuthResponse> login(LoginRequest request);
    
    /**
     * 获取当前用户信息
     * 
     * @param userId 用户ID
     * @return 用户信息
     */
    ApiResponse<UserInfoDTO> getCurrentUser(Long userId);
    
    /**
     * 更新用户信息
     * 
     * @param userId 用户ID
     * @param userInfo 用户信息
     * @return 更新结果
     */
    ApiResponse<UserInfoDTO> updateUserInfo(Long userId, UserInfoDTO userInfo);
    
    /**
     * 检查用户名是否可用
     * 
     * @param username 用户名
     * @return 是否可用
     */
    ApiResponse<Boolean> checkUsernameAvailable(String username);
    
    /**
     * 检查邮箱是否可用
     * 
     * @param email 邮箱
     * @return 是否可用
     */
    ApiResponse<Boolean> checkEmailAvailable(String email);
    
    /**
     * 检查用户名和邮箱是否可用
     * 
     * @param request 检查可用性请求
     * @return 检查结果
     */
    ApiResponse<String> checkAvailability(CheckAvailabilityRequest request);
} 