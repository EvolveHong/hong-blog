package com.hong.blogbackend.entity;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

/**
 * 前台用户实体类
 * 对应数据库表：frontend_user
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class FrontendUser {
    
    /**
     * 用户ID
     */
    private Long id;
    
    /**
     * 用户名(同时作为显示名称)
     */
    private String username;
    
    /**
     * 邮箱
     */
    private String email;
    
    /**
     * 密码(BCrypt加密)
     */
    private String password;
    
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
     * 状态：0-禁用，1-正常
     */
    private Integer status;
    
    /**
     * 最后登录时间
     */
    private LocalDateTime lastLoginTime;
    
    /**
     * 注册时间
     */
    private LocalDateTime createdTime;
} 