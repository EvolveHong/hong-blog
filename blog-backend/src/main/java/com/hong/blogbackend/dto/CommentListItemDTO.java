package com.hong.blogbackend.dto;

import lombok.Data;
import java.sql.Timestamp;
import com.hong.blogbackend.dto.CommentUserInfoDTO;

/**
 * 评论列表项DTO
 */
@Data
public class CommentListItemDTO {
    private Long id;           // 评论ID
    private Long userId;       // 用户ID
    private String content;    // 评论内容
    private String authorIp;   // 发布IP
    private Integer likeCount; // 点赞数
    private Timestamp createdTime; // 创建时间
    private Integer replyCount;    // 总回复数（父评论用）
    private CommentUserInfoDTO userInfo;     // 用户信息
    private Long parentId;         // 父评论ID
    private String replyToUsername; // 回复对象用户名

    /**
     * 当前用户是否已点赞
     */
    private Boolean isLiked;
}