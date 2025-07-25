package com.hong.blogbackend.service;

/**
 * Redis验证码服务接口
 * 使用Redis存储验证码，支持TTL自动过期
 */
public interface RedisCodeService {
    /**
     * 存储验证码
     * @param email 邮箱
     * @param code 验证码
     * @param type 类型 (REGISTER, RESET_PASSWORD)
     */
    void saveCode(String email, String code, String type);

    /**
     * 验证验证码
     * @param email 邮箱
     * @param code 验证码
     * @param type 类型
     * @return 是否验证成功
     */
    boolean verifyCode(String email, String code, String type);

    /**
     * 检查是否可以发送验证码（频率限制）
     * @param email 邮箱
     * @param type 类型
     * @return 是否可以发送
     */
    boolean canSendCode(String email, String type);

    /**
     * 设置发送限制（防止频繁发送）
     * @param email 邮箱
     * @param type 类型
     */
    void setResendLimit(String email, String type);

    /**
     * 获取验证码剩余有效时间
     * @param email 邮箱
     * @param type 类型
     * @return 剩余秒数，-1表示不存在
     */
    long getCodeTTL(String email, String type);

    /**
     * 获取重发限制剩余时间
     * @param email 邮箱
     * @param type 类型
     * @return 剩余秒数，-1表示可以发送
     */
    long getResendTTL(String email, String type);

    /**
     * 删除验证码
     * @param email 邮箱
     * @param type 类型
     */
    void deleteCode(String email, String type);

    /**
     * 清理所有过期的验证码（Redis TTL会自动清理）
     */
    void cleanExpiredCodes();
} 