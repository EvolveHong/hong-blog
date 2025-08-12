package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.common.PageResponse;
import com.hong.blogbackend.dto.PostDetailDTO;
import com.hong.blogbackend.dto.PostListDTO;
import com.hong.blogbackend.dto.TagDTO;
import com.hong.blogbackend.entity.PostViewLog;
import com.hong.blogbackend.mapper.PostMapper;
import com.hong.blogbackend.mapper.TagMapper;
import com.hong.blogbackend.mapper.ViewLogMapper;
import com.hong.blogbackend.service.PostService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.transaction.annotation.Transactional;
import java.util.HashMap;
import java.util.Map;

import java.util.List;

/**
 * 文章Service实现类
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class PostServiceImpl implements PostService {
    
    private final PostMapper postMapper;
    private final TagMapper tagMapper;
    private final ViewLogMapper viewLogMapper;
    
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
    @Override
    public PageResponse<PostListDTO> getPostList(Integer current, Integer size, Integer categoryId, String keyword, String sort, Long userId) {
        log.info("查询文章列表：current={}, size={}, categoryId={}, keyword={}, sort={}, userId={}", 
                current, size, categoryId, keyword, sort, userId);
        
        // 参数校验和默认值设置
        current = current == null || current < 1 ? 1 : current;
        size = size == null || size < 1 ? 10 : Math.min(size, 100); // 最大100条
        sort = StringUtils.hasText(sort) ? sort : "top_and_time_desc";
        
        // 计算偏移量
        Integer offset = (current - 1) * size;
        
        // 查询数据
        List<PostListDTO> posts = postMapper.selectPostList(offset, size, categoryId, keyword, sort, userId);
        Long total = postMapper.countPosts(categoryId, keyword);
        
        // 为每篇文章查询标签
        for (PostListDTO post : posts) {
            List<TagDTO> tags = tagMapper.selectTagsByPostId(post.getId());
            post.setTags(tags);
        }
        
        log.info("查询文章列表完成：共{}条记录", total);
        return PageResponse.of(posts, total, current, size);
    }
    
    /**
     * 根据ID查询文章详情
     * @param id 文章ID
     * @return 文章详情
     */
    @Override
    public PostDetailDTO getPostById(Long id, Long userId) {
        log.info("查询文章详情：id={}, userId={}", id, userId);
        
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("文章ID不能为空");
        }
        
        // 查询文章详情
        PostDetailDTO post = postMapper.selectPostById(id, userId);
        if (post == null) {
            throw new RuntimeException("文章不存在或已删除");
        }
        
        // 查询文章标签
        List<TagDTO> tags = tagMapper.selectTagsByPostId(id);
        post.setTags(tags);
        
        log.info("查询文章详情完成：title={}", post.getTitle());
        return post;
    }

    /**
     * 查询文章详情并记录浏览日志
     * @param postId 文章ID
     * @param userId 用户ID
     * @param ip 访客IP
     * @param ua 用户代理
     * @param referer 来源页面
     * @return 文章详情
     */
    @Override
    @Transactional
    public PostDetailDTO getPostDetailAndLog(Long postId, Long userId, String ip, String ua, String referer) {
        // 1. 查详情
        PostDetailDTO detail = postMapper.selectPostById(postId, userId);
        if (detail == null) throw new RuntimeException("文章不存在");
        // 2. 增加浏览量
        postMapper.incrementViewCount(postId);
        // 3. 插入浏览日志
        PostViewLog log = new PostViewLog();
        log.setPostId(postId);
        log.setUserId(userId);
        log.setVisitorIp(ip);
        log.setUserAgent(ua);
        log.setReferer(referer);
        viewLogMapper.insert(log);
        return detail;
    }
}