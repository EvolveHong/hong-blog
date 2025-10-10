package com.hong.blogbackend.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 文章实体类
 */
@Data
@EqualsAndHashCode(callSuper = false)
@TableName("post")
public class Post {
    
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
     * 文章内容(Markdown格式)
     */
    private String content;
    
    /**
     * HTML内容(缓存)
     */
    private String contentHtml;
    
    /**
     * 封面图片URL
     */
    private String coverImage;
    
    /**
     * 作者ID(管理员ID)
     */
    private Integer authorId;
    
    /**
     * 分类ID
     */
    private Integer categoryId;
    
    /**
     * 字数统计
     */
    private Integer wordCount;
    
    /**
     * 预计阅读时间(分钟)
     */
    private Integer readingTime;
    
    /**
     * 状态：0-草稿，1-发布，2-私密，3-删除
     */
    private Integer status;
    
    /**
     * 是否置顶：0-否，1-是
     */
    private Integer isTop;
    
    /**
     * 是否精选：0-否，1-是
     */
    private Integer isFeatured;
    
    /**
     * 是否允许评论：0-否，1-是
     */
    private Integer allowComment;
    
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
     * 发布时间
     */
    private LocalDateTime publishedTime;
    
    /**
     * 创建时间
     */
    private LocalDateTime createdTime;
    
    /**
     * 更新时间
     */
    private LocalDateTime updatedTime;
    
    // 关联字段（非数据库字段）
    /**
     * 分类名称
     */
    private String categoryName;
    
    /**
     * 作者名称
     */
    private String authorName;
    
    /**
     * 标签列表
     */
    private List<Tag> tags;
} 