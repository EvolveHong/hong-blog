package com.hong.blogbackend.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.sql.Timestamp;

/**
 * 评论实体类
 * 对应数据库表 comment
 */
@Data
@EqualsAndHashCode(callSuper = false)
@TableName("comment")
public class Comment {

    /**
     * 评论ID
     */
    private Long id;

    /**
     * 文章ID
     */
    private Long postId;

    /**
     * 父评论ID
     */
    private Long parentId;

    /**
     * 用户ID
     */
    private Long userId;

    /**
     * 评论者IP
     */
    private String authorIp;

    /**
     * 评论内容
     */
    private String content;

    /**
     * 状态
     */
    private Byte status;

    /**
     * 点赞数
     */
    private Integer likeCount;

    /**
     * 创建时间
     */
    private Timestamp createdTime;

    /**
     * 更新时间
     */
    private Timestamp updatedTime;
} 