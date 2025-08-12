package com.hong.blogbackend.controller;

import com.hong.blogbackend.common.ApiResponse;
import com.hong.blogbackend.common.PageResponse;
import com.hong.blogbackend.dto.PostDetailDTO;
import com.hong.blogbackend.dto.PostListDTO;
import com.hong.blogbackend.service.PostService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;
import org.springframework.security.core.Authentication;
import jakarta.servlet.http.HttpServletRequest;
import com.hong.blogbackend.util.IpUtils;

/**
 * 文章控制器
 */
@Slf4j
@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
@Validated
public class PostController {
    
    private final PostService postService;
    
    /**
     * 获取文章列表
     * @param current 当前页码
     * @param size 每页大小
     * @param categoryId 分类ID
     * @param keyword 关键词
     * @param sort 排序方式
     * @param authentication 认证信息
     * @return 文章列表
     */
    @GetMapping
    public ApiResponse<PageResponse<PostListDTO>> getPostList(
            @RequestParam(defaultValue = "1") @Min(1) Integer current,
            @RequestParam(defaultValue = "10") @Min(1) @Max(100) Integer size,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "top_and_time_desc") String sort,
            Authentication authentication) {
        
        Long userId = null;
        if (authentication != null && authentication.isAuthenticated()) {
            userId = (Long) authentication.getPrincipal();
        }
        
        log.info("API: 获取文章列表 - current={}, size={}, categoryId={}, keyword={}, sort={}, userId={}", 
                current, size, categoryId, keyword, sort, userId);
        
        try {
            PageResponse<PostListDTO> result = postService.getPostList(current, size, categoryId, keyword, sort, userId);
            return ApiResponse.success(result);
        } catch (Exception e) {
            log.error("获取文章列表失败", e);
            return ApiResponse.error("获取文章列表失败：" + e.getMessage());
        }
    }
    
    /**
     * 获取文章详情
     * @param id 文章ID
     * @param authentication 认证信息
     * @param request 请求对象
     * @return 文章详情
     */
    @GetMapping("/{id}")
    public ApiResponse<PostDetailDTO> getPostDetail(
        @PathVariable @Min(1) Long id,
        Authentication authentication,
        HttpServletRequest request
    ) {
        Long userId = null;
        String role = null;
        if (authentication != null && authentication.isAuthenticated()) {
            userId = (Long) authentication.getPrincipal();
            Object details = authentication.getDetails();
            if (details instanceof String) {
                role = (String) details;
            }
        }
        if ("admin".equals(role)) {
            // 管理员只查详情
            try {
                PostDetailDTO result = postService.getPostById(id, userId);
                return ApiResponse.success(result);
            } catch (IllegalArgumentException e) {
                log.warn("参数错误：{}", e.getMessage());
                return ApiResponse.error(400, e.getMessage());
            } catch (RuntimeException e) {
                log.warn("业务异常：{}", e.getMessage());
                return ApiResponse.error(404, e.getMessage());
            } catch (Exception e) {
                log.error("获取文章详情失败", e);
                return ApiResponse.error("获取文章详情失败：" + e.getMessage());
            }
        }
        // 非admin才收集ip、ua、referer
        String ip = IpUtils.getClientIp(request);
        String ua = request.getHeader("User-Agent");
        String referer = request.getHeader("Referer");
        try {
            PostDetailDTO result = postService.getPostDetailAndLog(id, userId, ip, ua, referer);
            return ApiResponse.success(result);
        } catch (IllegalArgumentException e) {
            log.warn("参数错误：{}", e.getMessage());
            return ApiResponse.error(400, e.getMessage());
        } catch (RuntimeException e) {
            log.warn("业务异常：{}", e.getMessage());
            return ApiResponse.error(404, e.getMessage());
        } catch (Exception e) {
            log.error("获取文章详情失败", e);
            return ApiResponse.error("获取文章详情失败：" + e.getMessage());
        }
    }
}