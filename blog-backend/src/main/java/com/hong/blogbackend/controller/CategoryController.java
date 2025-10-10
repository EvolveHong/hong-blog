package com.hong.blogbackend.controller;

import com.hong.blogbackend.common.ApiResponse;
import com.hong.blogbackend.dto.CategoryListDTO;
import com.hong.blogbackend.service.CategoryService;
import jakarta.annotation.Resource;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@Validated
public class CategoryController {

    @Resource
    private CategoryService categoryService;

    /**
     * 获取分类列表(根据表中sort_order排序，只返回post_count不为0的分类)
     * @return 分类列表
     */
    @GetMapping("/list")
    public ApiResponse<List<CategoryListDTO>> getCategoryList() {
        List<CategoryListDTO> result = categoryService.getCategoryList();
        return ApiResponse.success(result);
    }
}
