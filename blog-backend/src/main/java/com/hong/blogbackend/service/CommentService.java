package com.hong.blogbackend.service;

import com.hong.blogbackend.dto.CommentAddRequest;

/**
 * 评论Service接口
 */
public interface CommentService {
    /**
     * 添加评论
     * @param request 评论请求体
     * @param userId 用户ID（可为null）
     * @param ip 评论者IP
     * @return 新增评论ID
     */
    Long addComment(CommentAddRequest request, Long userId, String ip);

    /**
     * 分页获取父评论
     * @param postId 文章ID
     * @param cursor 游标
     * @param limit 数量
     * @return 父评论列表和下一页游标
     */
    com.hong.blogbackend.common.ApiResponse<java.util.Map<String, Object>> getParentComments(Long postId, Long cursor, Integer limit);

    /**
     * 分页获取子评论
     * @param parentId 父评论ID
     * @param cursor 游标
     * @param limit 数量
     * @return 子评论列表和下一页游标
     */
    com.hong.blogbackend.common.ApiResponse<java.util.Map<String, Object>> getReplyComments(Long parentId, Long cursor, Integer limit);
}
