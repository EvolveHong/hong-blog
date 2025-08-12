package com.hong.blogbackend.dto;

import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 文章列表DTO
 */
@Data
public class PostListDTO {
    
    /**
     * 文章ID
     */
    private Long id;
    
    /**
     * 文章标题
     */
    private String title;
    
    /**
     * 文章别名(URL友好)
     */
    private String slug;
    
    /**
     * 文章摘要
     */
    private String summary;
    
    /**
     * 封面图片URL
     */
    private String coverImage;
    
    /**
     * 作者
     */
    private String author;
    
    /**
     * 发布时间
     */
    private LocalDateTime publishTime;
    
    /**
     * 更新时间
     */
    private LocalDateTime updateTime;
    
    /**
     * 分类ID
     */
    private Integer categoryId;
    
    /**
     * 分类名称
     */
    private String categoryName;
    
    /**
     * 标签列表
     */
    private List<TagDTO> tags;
    
    /**
     * 浏览量
     */
    private Integer viewCount;
    
    /**
     * 点赞数
     */
    private Integer likeCount;
    
    /**
     * 评论数
     */
    private Integer commentCount;
    
    /**
     * 分享数
     */
    private Integer shareCount;
    
    /**
     * 是否置顶
     */
    private Boolean isTop;
    
    /**
     * 是否精选
     */
    private Boolean isFeatured;
    
    /**
     * 当前用户是否点赞过该文章
     */
    private Boolean isLiked;
    
    /**
     * 状态
     */
    private String status;
    
    /**
     * 创建时间
     */
    private LocalDateTime createdTime;
} 