package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.service.VerificationService;
import com.hong.blogbackend.service.EmailService;
import com.hong.blogbackend.service.RedisCodeService;
import com.hong.blogbackend.dto.SendCodeRequest;
import com.hong.blogbackend.mapper.FrontendUserMapper;
import com.hong.blogbackend.common.ApiResponse;
import com.hong.blogbackend.util.CodeGenerator;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

/**
 * 验证码服务实现类
 * 使用Redis存储验证码，支持TTL自动过期
 */
@Slf4j
@Service
public class VerificationServiceImpl implements VerificationService {
    
    @Autowired
    private RedisCodeService redisCodeService;
    
    @Autowired
    private FrontendUserMapper userMapper;
    
    @Autowired
    private EmailService emailService;
    
    /**
     * 发送验证码
     * @param request 发送验证码请求
     * @return 发送验证码结果
     */
    @Override
    public ApiResponse<String> sendCode(SendCodeRequest request) {
        try {
            String email = request.getEmail();
            String type = request.getType().toUpperCase();
            
            // 1. 验证邮箱和类型
            if (!isValidEmailAndType(email, type)) {
                return ApiResponse.error("邮箱或验证码类型无效");
            }
            
            // 2. 检查用户是否存在
            if ("REGISTER".equals(type)) {
                if (userMapper.findByEmail(email) != null) {
                    return ApiResponse.error("该邮箱已注册");
                }
            } else if ("RESET_PASSWORD".equals(type)) {
                if (userMapper.findByEmail(email) == null) {
                    return ApiResponse.error("该邮箱未注册");
                }
            }
            
            // 3. 检查发送频率限制
            if (!redisCodeService.canSendCode(email, type)) {
                long remainingSeconds = redisCodeService.getResendTTL(email, type);
                return ApiResponse.error("验证码发送过于频繁，请" + remainingSeconds + "秒后重试");
            }
            
            // 4. 生成验证码
            String code = CodeGenerator.generateSixDigitCode();
            
            // 5. 存储到Redis（带TTL自动过期）
            redisCodeService.saveCode(email, code, type);
            
            // 6. 设置发送频率限制
            redisCodeService.setResendLimit(email, type);
            
            // 7. 发送邮件
            boolean sendSuccess = emailService.sendVerificationCode(email, code, type);
            if (!sendSuccess) {
                // 发送失败时删除已存储的验证码
                redisCodeService.deleteCode(email, type);
                return ApiResponse.error("邮件发送失败，请稍后重试");
            }
            
            log.info("验证码发送成功: email={}, type={}", email, type);
            return ApiResponse.success("验证码发送成功，有效期5分钟");
            
        } catch (Exception e) {
            log.error("发送验证码失败", e);
            return ApiResponse.error("发送验证码失败：" + e.getMessage());
        }
    }
    
    /**
     * 验证验证码
     * @param email 邮箱
     * @param code 验证码
     * @param type 验证码类型
     * @return 验证结果
     */
    @Override
    public ApiResponse<Boolean> verifyCode(String email, String code, String type) {
        try {
            // 1. 参数验证
            if (!isValidEmailAndType(email, type) || !CodeGenerator.isValidSixDigitCode(code)) {
                return ApiResponse.error("参数无效");
            }
            
            String normalizedType = type.toUpperCase();
            
            // 2. 使用Redis验证码服务验证
            boolean isValid = redisCodeService.verifyCode(email, code, normalizedType);
            
            if (isValid) {
                log.info("验证码验证成功: email={}, type={}", email, normalizedType);
                return ApiResponse.success(true);
            } else {
                log.warn("验证码验证失败: email={}, type={}, code={}", email, normalizedType, code);
                return ApiResponse.error("验证码不正确或已过期");
            }
            
        } catch (Exception e) {
            log.error("验证码验证异常", e);
            return ApiResponse.error("验证码验证失败：" + e.getMessage());
        }
    }
    
    /**
     * 检查是否可以发送验证码
     * @param email 邮箱
     * @param type 验证码类型
     * @return 是否可以发送验证码
     */
    @Override
    public boolean canSendCode(String email, String type) {
        try {
            return redisCodeService.canSendCode(email, type.toUpperCase());
        } catch (Exception e) {
            log.error("检查验证码发送权限失败", e);
            return false;
        }
    }
    
    /**
     * 清理过期验证码
     * @return 清理结果
     */
    @Override
    public int cleanExpiredCodes() {
        try {
            // Redis会自动清理过期的key，无需手动清理
            redisCodeService.cleanExpiredCodes();
            log.info("Redis验证码清理完成（自动TTL清理）");
            return 0;
        } catch (Exception e) {
            log.error("清理过期验证码失败", e);
            return -1;
        }
    }
    
    /**
     * 验证邮箱和类型的有效性
     * @param email 邮箱
     * @param type 验证码类型
     * @return 是否有效
     */
    private boolean isValidEmailAndType(String email, String type) {
        if (email == null || email.trim().isEmpty()) {
            return false;
        }
        
        if (type == null) {
            return false;
        }
        
        String normalizedType = type.toUpperCase();
        if (!normalizedType.equals("REGISTER") && !normalizedType.equals("RESET_PASSWORD")) {
            return false;
        }
        
        // 简单的邮箱格式验证
        return email.matches("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$");
    }
} 