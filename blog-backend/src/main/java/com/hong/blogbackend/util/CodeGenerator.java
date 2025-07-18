package com.hong.blogbackend.util;

import org.springframework.stereotype.Component;

import java.security.SecureRandom;
import java.time.LocalDateTime;

/**
 * 验证码生成工具类
 */
@Component
public class CodeGenerator {
    
    private static final SecureRandom random = new SecureRandom();
    
    /**
     * 生成指定长度的数字验证码
     * 
     * @param length 验证码长度
     * @return 验证码
     */
    public static String generateNumericCode(int length) {
        StringBuilder code = new StringBuilder();
        for (int i = 0; i < length; i++) {
            code.append(random.nextInt(10));
        }
        return code.toString();
    }
    
    /**
     * 生成6位数字验证码
     * 
     * @return 6位验证码
     */
    public static String generateSixDigitCode() {
        return generateNumericCode(6);
    }
    
    /**
     * 生成字母数字混合验证码
     * 
     * @param length 验证码长度
     * @return 验证码
     */
    public static String generateAlphaNumericCode(int length) {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        StringBuilder code = new StringBuilder();
        for (int i = 0; i < length; i++) {
            code.append(chars.charAt(random.nextInt(chars.length())));
        }
        return code.toString();
    }
    
    /**
     * 检查验证码格式是否正确
     * 
     * @param code 验证码
     * @param expectedLength 期望长度
     * @return 是否正确
     */
    public static boolean isValidCode(String code, int expectedLength) {
        if (code == null || code.length() != expectedLength) {
            return false;
        }
        return code.matches("\\d{" + expectedLength + "}");
    }
    
    /**
     * 检查6位数字验证码格式
     * 
     * @param code 验证码
     * @return 是否正确
     */
    public static boolean isValidSixDigitCode(String code) {
        return isValidCode(code, 6);
    }
    
    /**
     * 计算过期时间
     * 
     * @param expireMinutes 过期分钟数
     * @return 过期时间
     */
    public static LocalDateTime calculateExpireTime(int expireMinutes) {
        return LocalDateTime.now().plusMinutes(expireMinutes);
    }
    
    /**
     * 检查是否过期
     * 
     * @param expireTime 过期时间
     * @return 是否过期
     */
    public static boolean isExpired(LocalDateTime expireTime) {
        return LocalDateTime.now().isAfter(expireTime);
    }
} 