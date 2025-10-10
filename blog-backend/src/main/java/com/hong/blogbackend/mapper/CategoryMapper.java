package com.hong.blogbackend.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hong.blogbackend.entity.Category;
import com.hong.blogbackend.dto.CategoryListDTO;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * 分类Mapper接口
 */
@Mapper
public interface CategoryMapper extends BaseMapper<Category> {

    /**
     * 获取分类列表 (根据表中sort_order排序，只返回post_count不为0的分类)
     * @return 分类列表
     */
    List<CategoryListDTO> selectCategoryList();
}