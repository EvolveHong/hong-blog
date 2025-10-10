package com.hong.blogbackend.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;
import java.time.LocalDateTime;

/**
 * 标签实体类
 */
@Data
@EqualsAndHashCode(callSuper = false)
@TableName("tag")
public class Tag {
    
    /**
     * 标签ID
     */
    private Integer id;
    
    /**
     * 标签名称
     */
    private String name;
    
    /**
     * 标签别名(URL友好)
     */
    private String slug;
    
    /**
     * 标签颜色(HEX)
     */
    private String color;
    
    /**
     * 标签描述
     */
    private String description;
    
    /**
     * 文章数量(冗余字段)
     */
    private Integer postCount;
    
    /**
     * 创建时间
     */
    private LocalDateTime createdTime;
} 