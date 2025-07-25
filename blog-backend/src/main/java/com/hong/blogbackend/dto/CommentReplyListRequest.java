package com.hong.blogbackend.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * 子评论分页请求DTO
 */
@Data
public class CommentReplyListRequest {
    /** 父评论ID */
    @NotNull(message = "父评论ID不能为空")
    private Long parentId;
    /** 分页游标（可选） */
    private Long cursor;
    /** 每页数量（默认5） */
    private Integer limit = 5;
} 