package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.service.EmailService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;

/**
 * 邮件服务实现类
 */
@Slf4j
@Service
public class EmailServiceImpl implements EmailService {
    
    @Autowired
    private JavaMailSender mailSender;
    
    @Value("${spring.mail.username}")
    private String fromEmail;
    
    /**
     * 发送验证码
     * @param email 邮箱
     * @param code 验证码
     * @param type 验证码类型
     * @return 发送结果
     */
    @Override
    public boolean sendVerificationCode(String email, String code, String type) {
        switch (type) {
            case "REGISTER":
                return sendRegisterCode(email, code);
            case "RESET_PASSWORD":
                return sendResetPasswordCode(email, code);
            default:
                log.error("未知的验证码类型: {}", type);
                return false;
        }
    }
    
    /**
     * 发送注册验证码
     * @param email 邮箱
     * @param code 验证码
     * @return 发送结果
     */
    @Override
    public boolean sendRegisterCode(String email, String code) {
        String subject = "【HongBlog】注册验证码";
        String content = buildRegisterCodeHtml(code);
        return sendHtmlMail(email, subject, content);
    }
    
    /**
     * 发送密码重置验证码
     * @param email 邮箱
     * @param code 验证码
     * @return 发送结果
     */
    @Override
    public boolean sendResetPasswordCode(String email, String code) {
        String subject = "【HongBlog】密码重置验证码";
        String content = buildResetPasswordCodeHtml(code);
        return sendHtmlMail(email, subject, content);
    }
    
    /**
     * 发送文本邮件
     * @param to 收件人
     * @param subject 主题
     * @param content 内容
     * @return 发送结果
     */
    @Override
    public boolean sendTextMail(String to, String subject, String content) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(content);
            
            mailSender.send(message);
            log.info("文本邮件发送成功: {} -> {}", fromEmail, to);
            return true;
        } catch (Exception e) {
            log.error("文本邮件发送失败: {} -> {}, 错误: {}", fromEmail, to, e.getMessage());
            return false;
        }
    }
    
    /**
     * 发送HTML邮件
     * @param to 收件人
     * @param subject 主题
     * @param content 内容
     * @return 发送结果
     */
    @Override
    public boolean sendHtmlMail(String to, String subject, String content) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            
            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(content, true);
            
            mailSender.send(message);
            log.info("HTML邮件发送成功: {} -> {}", fromEmail, to);
            return true;
        } catch (Exception e) {
            log.error("HTML邮件发送失败: {} -> {}, 错误: {}", fromEmail, to, e.getMessage());
            return false;
        }
    }
    
    /**
     * 构建注册验证码HTML内容
     */
    private String buildRegisterCodeHtml(String code) {
        return "<!DOCTYPE html>" +
                "<html>" +
                "<head><meta charset='UTF-8'></head>" +
                "<body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>" +
                "<div style='max-width: 600px; margin: 0 auto; padding: 20px;'>" +
                "<h2 style='color: #6366f1; text-align: center;'>【HongBlog】邮箱验证码</h2>" +
                "<p>您好！</p>" +
                "<p>您正在注册 <strong>HongBlog</strong> 账户，验证码为：</p>" +
                "<div style='text-align: center; margin: 20px 0;'>" +
                "<span style='font-size: 24px; font-weight: bold; color: #6366f1; background: #f3f4f6; padding: 10px 20px; border-radius: 8px; letter-spacing: 2px;'>" +
                code +
                "</span>" +
                "</div>" +
                "<p>验证码有效期为 <strong>5 分钟</strong>，请及时使用。</p>" +
                "<p>如果这不是您的操作，请忽略此邮件。</p>" +
                "<hr style='margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;'>" +
                "<p style='color: #666; font-size: 12px; text-align: center;'>此邮件由系统自动发送，请勿回复。</p>" +
                "<p style='color: #666; font-size: 12px; text-align: center;'>© 2025 HongBlog. All rights reserved.</p>" +
                "</div>" +
                "</body>" +
                "</html>";
    }
    
    /**
     * 构建密码重置验证码HTML内容
     */
    private String buildResetPasswordCodeHtml(String code) {
        return "<!DOCTYPE html>" +
                "<html>" +
                "<head><meta charset='UTF-8'></head>" +
                "<body style='font-family: Arial, sans-serif; line-height: 1.6; color: #333;'>" +
                "<div style='max-width: 600px; margin: 0 auto; padding: 20px;'>" +
                "<h2 style='color: #ef4444; text-align: center;'>【HongBlog】密码重置验证码</h2>" +
                "<p>您好！</p>" +
                "<p>您正在重置 <strong>HongBlog</strong> 账户密码，验证码为：</p>" +
                "<div style='text-align: center; margin: 20px 0;'>" +
                "<span style='font-size: 24px; font-weight: bold; color: #ef4444; background: #fef2f2; padding: 10px 20px; border-radius: 8px; letter-spacing: 2px;'>" +
                code +
                "</span>" +
                "</div>" +
                "<p>验证码有效期为 <strong>5 分钟</strong>，请及时使用。</p>" +
                "<p style='color: #ef4444;'><strong>如果这不是您的操作，请立即检查账户安全！</strong></p>" +
                "<hr style='margin: 20px 0; border: none; border-top: 1px solid #e5e7eb;'>" +
                "<p style='color: #666; font-size: 12px; text-align: center;'>此邮件由系统自动发送，请勿回复。</p>" +
                "<p style='color: #666; font-size: 12px; text-align: center;'>© 2025 HongBlog. All rights reserved.</p>" +
                "</div>" +
                "</body>" +
                "</html>";
    }
} 