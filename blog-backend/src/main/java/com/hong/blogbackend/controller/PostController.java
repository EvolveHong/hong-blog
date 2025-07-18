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
     * @return 文章列表
     */
    @GetMapping
    public ApiResponse<PageResponse<PostListDTO>> getPostList(
            @RequestParam(defaultValue = "1") @Min(1) Integer current,
            @RequestParam(defaultValue = "10") @Min(1) @Max(100) Integer size,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "top_and_time_desc") String sort) {
        
        log.info("API: 获取文章列表 - current={}, size={}, categoryId={}, keyword={}, sort={}", 
                current, size, categoryId, keyword, sort);
        
        try {
            PageResponse<PostListDTO> result = postService.getPostList(current, size, categoryId, keyword, sort);
            return ApiResponse.success(result);
        } catch (Exception e) {
            log.error("获取文章列表失败", e);
            return ApiResponse.error("获取文章列表失败：" + e.getMessage());
        }
    }
    
    /**
     * 获取文章详情
     * @param id 文章ID
     * @return 文章详情
     */
    @GetMapping("/{id}")
    public ApiResponse<PostDetailDTO> getPostById(@PathVariable @Min(1) Long id) {
        log.info("API: 获取文章详情 - id={}", id);
        
        try {
            PostDetailDTO result = postService.getPostById(id);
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