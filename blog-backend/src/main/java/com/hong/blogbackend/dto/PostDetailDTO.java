package com.hong.blogbackend.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 文章详情DTO
 */
@Data
@EqualsAndHashCode(callSuper = true)
public class PostDetailDTO extends PostListDTO {
    
    /**
     * 文章内容(Markdown格式)
     */
    private String content;
    
    /**
     * HTML内容
     */
    private String contentHtml;
    
    /**
     * 预计阅读时间(分钟)
     */
    private Integer readingTime;
    
    /**
     * 字数统计
     */
    private Integer wordCount;

    /**
     * 当前用户是否已点赞
     */
    private Boolean isLiked;
}