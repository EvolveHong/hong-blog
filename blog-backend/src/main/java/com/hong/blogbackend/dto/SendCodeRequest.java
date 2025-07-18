package com.hong.blogbackend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/**
 * 发送验证码请求DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SendCodeRequest {
    
    /**
     * 邮箱
     */
    @NotBlank(message = "邮箱不能为空")
    @Email(message = "邮箱格式不正确")
    private String email;
    
    /**
     * 验证码类型：REGISTER, RESET_PASSWORD
     */
    @NotBlank(message = "验证码类型不能为空")
    private String type;
} 