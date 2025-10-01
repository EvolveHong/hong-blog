package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.dto.CommentAddRequest;
import com.hong.blogbackend.entity.Comment;
import com.hong.blogbackend.mapper.CommentMapper;
import com.hong.blogbackend.mapper.PostMapper;
import com.hong.blogbackend.service.CommentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.hong.blogbackend.dto.CommentListItemDTO;
import com.hong.blogbackend.common.ApiResponse;

import java.util.List;
import java.util.Map;

/**
 * 评论Service实现类
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class CommentServiceImpl implements CommentService {
    private final CommentMapper commentMapper;
    private final PostMapper postMapper;

    @Override
    public ApiResponse<Map<String, Object>> getParentComments(Long postId, Long cursor, Integer limit, Long userId) {
        if (limit == null || limit <= 0) limit = 10;
        List<CommentListItemDTO> list = commentMapper.selectParentComments(postId, cursor, limit, userId);
        Long nextCursor = (list.size() == limit) ? list.getLast().getId() : 0L;
        Map<String, Object> data = new java.util.HashMap<>();
        data.put("list", list);
        data.put("next_cursor", nextCursor);
        return ApiResponse.success(data);
    }

    @Override
    public ApiResponse<Map<String, Object>> getReplyComments(Long parentId, Long cursor, Integer limit, Long userId) {
        if (limit == null || limit <= 0) limit = 5;
        List<CommentListItemDTO> list = commentMapper.selectReplyComments(parentId, cursor, limit, userId);
        Long nextCursor = (list.size() == limit) ? list.getLast().getId() : 0L;
        Map<String, Object> data = new java.util.HashMap<>();
        data.put("list", list);
        data.put("next_cursor", nextCursor);
        return ApiResponse.success(data);
    }

    /**
     * 添加评论，插入评论表并更新文章评论数
     * @param request 评论请求
     * @param userId 用户ID
     * @param ip 访客IP
     * @return 新增评论ID
     */
    @Override
    @Transactional
    public Long addComment(CommentAddRequest request, Long userId, String ip) {
        Comment comment = new Comment();
        comment.setPostId(request.getPostId());
        comment.setParentId(request.getParentId());
        comment.setUserId(userId);
        comment.setAuthorIp(ip);
        comment.setContent(request.getContent());
        comment.setStatus((byte)1); // 默认已发布
        comment.setLikeCount(0);
        // 插入评论
        commentMapper.insert(comment);
        // 更新文章评论数
        postMapper.incrementCommentCount(request.getPostId());
        return comment.getId();
    }

    /**
     * 删除评论，删除评论表并更新文章评论数
     * @param commentId 评论ID
     * @param userId 用户ID
     */
    @Override
    @Transactional
    public void deleteComment(Long commentId, Long userId){
        // 检查评论是否存在
        Comment comment = commentMapper.selectById(commentId);
        if(comment == null){
            throw new IllegalArgumentException("评论不存在");
        }
        // 检查用户是否有权限删除
        if(!comment.getUserId().equals(userId)){
            throw new IllegalArgumentException("您没有权限删除此评论");
        }
        // 检查评论是否已被删除
        if(comment.getStatus() == 2 || comment.getStatus() == 0){
            throw new IllegalArgumentException("评论已被删除或还未审核通过");
        }
        // 删除评论
        commentMapper.softDeleteById(commentId);
        // 更新文章评论数
        postMapper.decrementCommentCount(comment.getPostId());
    }
}
