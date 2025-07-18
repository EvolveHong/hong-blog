package com.hong.blogbackend.dto;

import lombok.Data;

/**
 * 标签DTO
 */
@Data
public class TagDTO {
    
    /**
     * 标签ID
     */
    private Integer id;
    
    /**
     * 标签名称
     */
    private String name;
    
    /**
     * 标签颜色(HEX)
     */
    private String color;
} 