package com.hong.blogbackend.entity;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.sql.Timestamp;

/**
 * 文章浏览日志实体
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PostViewLog {
    private Long id;           // 记录ID
    private Long postId;       // 文章ID
    private Long userId;       // 用户ID（可为空）
    private String visitorIp;  // 访客IP
    private String userAgent;  // 用户代理
    private String referer;    // 来源页面
    private Timestamp createdTime; // 访问时间
} 