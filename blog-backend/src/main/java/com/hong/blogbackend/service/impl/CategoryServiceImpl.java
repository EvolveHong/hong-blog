package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.dto.CategoryListDTO;
import com.hong.blogbackend.mapper.CategoryMapper;
import com.hong.blogbackend.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final CategoryMapper categoryMapper;

    @Override
    public List<CategoryListDTO> getCategoryList() {
        return categoryMapper.selectCategoryList();
    }
}
