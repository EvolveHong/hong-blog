package com.hong.blogbackend.service;

/**
 * 邮件服务接口
 */
public interface EmailService {
    
    /**
     * 发送验证码邮件
     * 
     * @param email 收件人邮箱
     * @param code 验证码
     * @param type 验证码类型
     * @return 是否发送成功
     */
    boolean sendVerificationCode(String email, String code, String type);
    
    /**
     * 发送注册验证码邮件
     * 
     * @param email 收件人邮箱
     * @param code 验证码
     * @return 是否发送成功
     */
    boolean sendRegisterCode(String email, String code);
    
    /**
     * 发送密码重置验证码邮件
     * 
     * @param email 收件人邮箱
     * @param code 验证码
     * @return 是否发送成功
     */
    boolean sendResetPasswordCode(String email, String code);
    
    /**
     * 发送纯文本邮件
     * 
     * @param to 收件人
     * @param subject 主题
     * @param content 内容
     * @return 是否发送成功
     */
    boolean sendTextMail(String to, String subject, String content);
    
    /**
     * 发送HTML邮件
     * 
     * @param to 收件人
     * @param subject 主题
     * @param content HTML内容
     * @return 是否发送成功
     */
    boolean sendHtmlMail(String to, String subject, String content);
} 