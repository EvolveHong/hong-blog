package com.hong.blogbackend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 添加评论请求DTO
 */
@Data
public class CommentAddRequest {

    /**
     * 文章ID
     */
    @NotNull(message = "文章ID不能为空")
    private Long postId;

    /**
     * 父评论ID
     */
    private Long parentId;

    /**
     * 评论内容
     */
    @NotBlank(message = "评论内容不能为空")
    private String content;
} 