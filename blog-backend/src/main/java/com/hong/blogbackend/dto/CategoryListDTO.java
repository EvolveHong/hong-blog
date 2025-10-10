package com.hong.blogbackend.dto;

import lombok.Data;

@Data
public class CategoryListDTO {

    /**
     * 分类ID
     */
    private Integer id;

    /**
     * 分类名称
     */
    private String name;

    /**
     * 分类描述
     */
    private String description;

    /**
     * 文章数量
     */
    private Integer postCount;
}