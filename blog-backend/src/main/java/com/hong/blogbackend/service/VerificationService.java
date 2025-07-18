package com.hong.blogbackend.service;

import com.hong.blogbackend.dto.SendCodeRequest;
import com.hong.blogbackend.common.ApiResponse;

/**
 * 验证码服务接口
 */
public interface VerificationService {
    
    /**
     * 发送验证码
     * 
     * @param request 发送验证码请求
     * @return 发送结果
     */
    ApiResponse<String> sendCode(SendCodeRequest request);
    
    /**
     * 验证验证码
     * 
     * @param email 邮箱
     * @param code 验证码
     * @param type 验证码类型
     * @return 验证结果
     */
    ApiResponse<Boolean> verifyCode(String email, String code, String type);
    
    /**
     * 检查发送频率限制
     * 
     * @param email 邮箱
     * @param type 验证码类型
     * @return 是否可以发送
     */
    boolean canSendCode(String email, String type);
    
    /**
     * 清理过期的验证码
     * 
     * @return 清理数量
     */
    int cleanExpiredCodes();
} 