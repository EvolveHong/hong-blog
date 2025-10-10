package com.hong.blogbackend.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 分类实体类
 */
@Data
@EqualsAndHashCode(callSuper = false)
@TableName("category")
public class Category {
    
    /**
     * 分类ID
     */
    private Integer id;
    
    /**
     * 分类名称
     */
    private String name;
    
    /**
     * 分类别名(URL友好)
     */
    private String slug;
    
    /**
     * 分类描述
     */
    private String description;
    
    /**
     * 分类封面图
     */
    private String coverImage;
    
    /**
     * 排序权重
     */
    private Integer sortOrder;
    
    /**
     * 文章数量(冗余字段)
     */
    private Integer postCount;
    
    /**
     * 创建时间
     */
    private LocalDateTime createdTime;
    
    /**
     * 更新时间
     */
    private LocalDateTime updatedTime;
} 