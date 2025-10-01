package com.hong.blogbackend.controller;

import com.hong.blogbackend.common.ApiResponse;
import com.hong.blogbackend.dto.CommentAddRequest;
import com.hong.blogbackend.service.CommentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.core.Authentication;
import com.hong.blogbackend.util.IpUtils;

/**
 * 评论控制器
 */
@Slf4j
@RestController
@RequestMapping("/api/comments")
@RequiredArgsConstructor
@Validated
public class CommentController {
    private final CommentService commentService;

    /**
     * 分页获取父评论
     * @param postId 文章ID
     * @param cursor 游标
     * @param limit 数量
     * @param authentication 认证信息
     * @return 父评论分页结果
     */
    @GetMapping("/parents")
    public ApiResponse<java.util.Map<String, Object>> getParentComments(
            @RequestParam Long postId,
            @RequestParam(required = false) Long cursor,
            @RequestParam(required = false) Integer limit,
            Authentication authentication) {
        
        Long userId = null;
        if (authentication != null && authentication.isAuthenticated()) {
            userId = (Long) authentication.getPrincipal();
        }
        
        return commentService.getParentComments(postId, cursor, limit, userId);
    }

    /**
     * 分页获取子评论
     * @param parentId 父评论ID
     * @param cursor 游标
     * @param limit 数量
     * @param authentication 认证信息
     * @return 子评论分页结果
     */
    @GetMapping("/replies")
    public ApiResponse<java.util.Map<String, Object>> getReplyComments(
            @RequestParam Long parentId,
            @RequestParam(required = false) Long cursor,
            @RequestParam(required = false) Integer limit,
            Authentication authentication) {
        
        Long userId = null;
        if (authentication != null && authentication.isAuthenticated()) {
            userId = (Long) authentication.getPrincipal();
        }
        
        return commentService.getReplyComments(parentId, cursor, limit, userId);
    }

    /**
     * 添加评论
     * @param requestBody 评论请求体
     * @param authentication 登录信息
     * @param request HttpServletRequest
     * @return 添加结果
     */
    @PostMapping
    public ApiResponse<Long> addComment(@RequestBody @Validated CommentAddRequest requestBody,
                                        Authentication authentication,
                                        HttpServletRequest request) {
        Long userId = (Long) authentication.getPrincipal();
        String ip = IpUtils.getClientIp(request);
        try {
            Long commentId = commentService.addComment(requestBody, userId, ip);
            return ApiResponse.success(commentId);
        } catch (Exception e) {
            log.error("添加评论失败", e);
            return ApiResponse.error("添加评论失败：" + e.getMessage());
        }
    }

    /**
     * 删除评论
     * @param commentId 评论ID
     * @param authentication 登录信息
     * @return 删除结果
     */
    @PostMapping("/delete")
    public ApiResponse<Void> deleteComment(@RequestBody @Validated Long commentId,
                                           Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        try {
            commentService.deleteComment(commentId, userId);
            return ApiResponse.success();
        } catch (Exception e) {
            log.error("删除评论失败", e);
            return ApiResponse.error("删除评论失败：" + e.getMessage());
        }
    }
}
