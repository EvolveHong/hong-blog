package com.hong.blogbackend.service;

import com.hong.blogbackend.common.PageResponse;
import com.hong.blogbackend.dto.PostDetailDTO;
import com.hong.blogbackend.dto.PostListDTO;

/**
 * 文章Service接口
 */
public interface PostService {
    
    /**
     * 查询文章列表
     * @param current 当前页码
     * @param size 每页大小
     * @param categoryId 分类ID
     * @param keyword 关键词
     * @param sort 排序方式
     * @param userId 当前用户ID（可为null）
     * @return 文章列表
     */
    PageResponse<PostListDTO> getPostList(Integer current, Integer size, Integer categoryId, String keyword, String sort, Long userId);
    
    /**
     * 根据ID查询文章详情
     * @param id 文章ID
     * @return 文章详情
     */
    PostDetailDTO getPostById(Long id, Long userId);

    /**
     * 根据ID查询文章详情并更新访问量和访问日志
     * @param postId 文章ID
     * @param userId 用户ID
     * @param ip 用户IP
     * @param ua 用户代理
     * @param referer 访问来源
     * @return 文章详情
     */
    PostDetailDTO getPostDetailAndLog(Long postId, Long userId, String ip, String ua, String referer);
}