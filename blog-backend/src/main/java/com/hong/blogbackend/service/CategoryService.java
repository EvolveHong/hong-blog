package com.hong.blogbackend.service;

import com.hong.blogbackend.dto.CategoryListDTO;

import java.util.List;

public interface CategoryService {

    /**
     * 获取分类列表(根据表中sort_order排序，只返回post_count不为0的分类)
     * @return 分类列表
     */
    List<CategoryListDTO> getCategoryList();
}
