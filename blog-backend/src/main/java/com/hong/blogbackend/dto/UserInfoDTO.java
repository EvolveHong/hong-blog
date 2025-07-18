package com.hong.blogbackend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

/**
 * 用户信息DTO
 * 用于返回给前端的用户信息（不包含敏感信息）
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserInfoDTO {
    
    /**
     * 用户ID
     */
    private Long id;
    
    /**
     * 用户名
     */
    private String username;
    
    /**
     * 邮箱
     */
    private String email;
    
    /**
     * 头像URL
     */
    private String avatarUrl;
    
    /**
     * 个人简介
     */
    private String bio;
    
    /**
     * 个人网站
     */
    private String website;
    
    /**
     * 注册时间
     */
    private LocalDateTime createdTime;
    
    /**
     * 最后登录时间
     */
    private LocalDateTime lastLoginTime;
} 