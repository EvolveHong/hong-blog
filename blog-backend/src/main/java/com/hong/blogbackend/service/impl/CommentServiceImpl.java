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

    @Override
    public ApiResponse<Map<String, Object>> getParentComments(Long postId, Long cursor, Integer limit, Long userId) {
        if (limit == null || limit <= 0) limit = 10;
        List<CommentListItemDTO> list = commentMapper.selectParentComments(postId, cursor, limit, userId);
        Long nextCursor = (list.size() == limit) ? list.get(list.size() - 1).getId() : 0L;
        Map<String, Object> data = new java.util.HashMap<>();
        data.put("list", list);
        data.put("next_cursor", nextCursor);
        return ApiResponse.success(data);
    }

    @Override
    public ApiResponse<Map<String, Object>> getReplyComments(Long parentId, Long cursor, Integer limit, Long userId) {
        if (limit == null || limit <= 0) limit = 5;
        List<CommentListItemDTO> list = commentMapper.selectReplyComments(parentId, cursor, limit, userId);
        Long nextCursor = (list.size() == limit) ? list.get(list.size() - 1).getId() : 0L;
        Map<String, Object> data = new java.util.HashMap<>();
        data.put("list", list);
        data.put("next_cursor", nextCursor);
        return ApiResponse.success(data);
    }
}
