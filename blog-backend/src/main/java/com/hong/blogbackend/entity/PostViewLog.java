package com.hong.blogbackend.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.sql.Timestamp;

/**
 * 文章浏览日志实体
 * 对应数据库表 post_view_log
 */
@Data
@EqualsAndHashCode(callSuper = false)
@TableName("post_view_log")
public class PostViewLog {

    /**
     * 记录ID
     */
    private Long id;

    /**
     * 文章ID
     */
    private Long postId;

    /**
     * 用户ID（可为空）
     */
    private Long userId;

    /**
     * 访客IP
     */
    private String visitorIp;

    /**
     * 用户代理
     */
    private String userAgent;

    /**
     * 来源页面
     */
    private String referer;

    /**
     * 访问时间
     */
    private Timestamp createdTime;
} 