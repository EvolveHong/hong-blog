package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.service.RedisCodeService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

/**
 * Redis验证码服务实现类
 * 使用Redis存储验证码，支持TTL自动过期
 */
@Slf4j
@Service
public class RedisCodeServiceImpl implements RedisCodeService {
    @Autowired
    private StringRedisTemplate redisTemplate;

    @Value("${app.verification.code.expire:300}")
    private Integer codeExpireSeconds;

    @Value("${app.verification.code.resend-interval:60}")
    private Integer resendIntervalSeconds;

    // Redis Key前缀
    private static final String CODE_PREFIX = "email_code:";
    private static final String RESEND_PREFIX = "resend_limit:";

    /**
     * 存储验证码
     * @param email 邮箱
     * @param code 验证码
     * @param type 验证码类型
     */
    @Override
    public void saveCode(String email, String code, String type) {
        String key = buildCodeKey(email, type);
        redisTemplate.opsForValue().set(key, code, codeExpireSeconds, TimeUnit.SECONDS);
        log.info("验证码已存储到Redis: email={}, type={}, expire={}s", email, type, codeExpireSeconds);
    }

    /**
     * 验证验证码
     * @param email 邮箱
     * @param code 验证码
     * @param type 验证码类型
     * @return 验证结果
     */
    @Override
    public boolean verifyCode(String email, String code, String type) {
        String key = buildCodeKey(email, type);
        String storedCode = redisTemplate.opsForValue().get(key);
        if (storedCode == null) {
            log.warn("验证码不存在或已过期: email={}, type={}", email, type);
            return false;
        }
        boolean isValid = storedCode.equals(code);
        if (isValid) {
            redisTemplate.delete(key);
            log.info("验证码验证成功: email={}, type={}", email, type);
        } else {
            log.warn("验证码错误: email={}, type={}, expected={}, actual={}", email, type, storedCode, code);
        }
        return isValid;
    }

    /**
     * 检查是否可以发送验证码（频率限制）
     * @param email 邮箱
     * @param type 验证码类型
     * @return 是否可以发送验证码
     */
    @Override
    public boolean canSendCode(String email, String type) {
        String resendKey = buildResendKey(email, type);
        String lastSendTime = redisTemplate.opsForValue().get(resendKey);
        return lastSendTime == null;
    }

    /**
     * 设置发送限制（防止频繁发送）
     * @param email 邮箱
     * @param type 验证码类型
     */
    @Override
    public void setResendLimit(String email, String type) {
        String resendKey = buildResendKey(email, type);
        redisTemplate.opsForValue().set(
            resendKey,
            String.valueOf(System.currentTimeMillis()),
            resendIntervalSeconds,
            TimeUnit.SECONDS
        );
        log.info("设置验证码发送限制: email={}, type={}, interval={}s", email, type, resendIntervalSeconds);
    }

    /**
     * 获取验证码剩余有效时间
     * @param email 邮箱
     * @param type 验证码类型
     * @return 剩余有效时间
     */
    @Override
    public long getCodeTTL(String email, String type) {
        String key = buildCodeKey(email, type);
        return redisTemplate.getExpire(key, TimeUnit.SECONDS);
    }

    /**
     * 获取重发限制剩余时间
     * @param email 邮箱
     * @param type 验证码类型
     * @return 剩余有效时间
     */
    @Override
    public long getResendTTL(String email, String type) {
        String resendKey = buildResendKey(email, type);
        return redisTemplate.getExpire(resendKey, TimeUnit.SECONDS);
    }

    /**
     * 删除验证码
     * @param email 邮箱
     * @param type 验证码类型
     */
    @Override
    public void deleteCode(String email, String type) {
        String key = buildCodeKey(email, type);
        redisTemplate.delete(key);
        log.info("验证码已删除: email={}, type={}", email, type);
    }

    /**
     * 构建验证码存储Key
     * @param email 邮箱
     * @param type 验证码类型
     * @return 验证码存储Key
     */
    private String buildCodeKey(String email, String type) {
        return CODE_PREFIX + type.toLowerCase() + ":" + email.toLowerCase();
    }

    /**
     * 构建重发限制Key
     * @param email 邮箱
     * @param type 验证码类型
     * @return 重发限制Key
     */
    private String buildResendKey(String email, String type) {
        return RESEND_PREFIX + type.toLowerCase() + ":" + email.toLowerCase();
    }

    /**
     * 清理所有过期的验证码（Redis TTL会自动清理）
     * @return 清理结果
     */
    @Override
    public void cleanExpiredCodes() {
        log.info("Redis会自动清理过期验证码，无需手动清理");
    }
} 