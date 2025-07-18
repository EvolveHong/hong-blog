package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.common.PageResponse;
import com.hong.blogbackend.dto.PostDetailDTO;
import com.hong.blogbackend.dto.PostListDTO;
import com.hong.blogbackend.dto.TagDTO;
import com.hong.blogbackend.mapper.PostMapper;
import com.hong.blogbackend.mapper.TagMapper;
import com.hong.blogbackend.service.PostService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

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
    
    @Override
    public PageResponse<PostListDTO> getPostList(Integer current, Integer size, Integer categoryId, String keyword, String sort) {
        log.info("查询文章列表：current={}, size={}, categoryId={}, keyword={}, sort={}", 
                current, size, categoryId, keyword, sort);
        
        // 参数校验和默认值设置
        current = current == null || current < 1 ? 1 : current;
        size = size == null || size < 1 ? 10 : Math.min(size, 100); // 最大100条
        sort = StringUtils.hasText(sort) ? sort : "top_and_time_desc";
        
        // 计算偏移量
        Integer offset = (current - 1) * size;
        
        // 查询数据
        List<PostListDTO> posts = postMapper.selectPostList(offset, size, categoryId, keyword, sort);
        Long total = postMapper.countPosts(categoryId, keyword);
        
        // 为每篇文章查询标签
        for (PostListDTO post : posts) {
            List<TagDTO> tags = tagMapper.selectTagsByPostId(post.getId());
            post.setTags(tags);
        }
        
        log.info("查询文章列表完成：共{}条记录", total);
        return PageResponse.of(posts, total, current, size);
    }
    
    @Override
    public PostDetailDTO getPostById(Long id) {
        log.info("查询文章详情：id={}", id);
        
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("文章ID不能为空");
        }
        
        // 查询文章详情
        PostDetailDTO post = postMapper.selectPostById(id);
        if (post == null) {
            throw new RuntimeException("文章不存在或已删除");
        }
        
        // 查询文章标签
        List<TagDTO> tags = tagMapper.selectTagsByPostId(id);
        post.setTags(tags);
        
        log.info("查询文章详情完成：title={}", post.getTitle());
        return post;
    }
} 