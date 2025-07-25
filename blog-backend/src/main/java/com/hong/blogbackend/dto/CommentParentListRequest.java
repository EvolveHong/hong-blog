package com.hong.blogbackend.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 父评论分页请求DTO
 */
@Data
public class CommentParentListRequest {
    /** 文章ID */
    @NotNull(message = "文章ID不能为空")
    private Long postId;
    /** 分页游标（可选） */
    private Long cursor;
    /** 每页数量（默认10） */
    private Integer limit = 10;
} 