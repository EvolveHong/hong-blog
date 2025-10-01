package com.hong.blogbackend.service;

import com.hong.blogbackend.dto.CommentAddRequest;
import com.hong.blogbackend.common.ApiResponse;
import java.util.Map;

/**
 * 评论服务接口
 */
public interface CommentService {

    /**
     * 分页获取父评论
     * @param postId 文章ID
     * @param cursor 游标
     * @param limit 数量
     * @param userId 当前用户ID（可为null）
     * @return 父评论分页结果
     */
    ApiResponse<Map<String, Object>> getParentComments(Long postId, Long cursor, Integer limit, Long userId);
    
    /**
     * 分页获取子评论
     * @param parentId 父评论ID
     * @param cursor 游标
     * @param limit 数量
     * @param userId 当前用户ID（可为null）
     * @return 子评论分页结果
     */
    ApiResponse<Map<String, Object>> getReplyComments(Long parentId, Long cursor, Integer limit, Long userId);

    /**
     * 添加评论
     * @param request 评论请求
     * @param userId 用户ID
     * @param ip 访客IP
     * @return 新增评论ID
     */
    Long addComment(CommentAddRequest request, Long userId, String ip);

     /**
      * 删除评论
      * @param commentId 评论ID
      * @param userId 用户ID
      */
    void deleteComment(Long commentId, Long userId);
}
