package com.hong.blogbackend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * 认证响应DTO
 * 用于登录成功后返回token和用户信息
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    
    /**
     * JWT Token
     */
    private String token;
    
    /**
     * Token类型，通常是Bearer
     */
    private String type = "Bearer";
    
    /**
     * 用户信息
     */
    private UserInfoDTO userInfo;
    
    /**
     * 构造函数
     */
    public AuthResponse(String token, UserInfoDTO userInfo) {
        this.token = token;
        this.type = "Bearer";
        this.userInfo = userInfo;
    }
} 