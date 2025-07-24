package com.hong.blogbackend.mapper;

import com.hong.blogbackend.dto.TagDTO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import java.util.List;

/**
 * 标签Mapper接口
 */
@Mapper
public interface TagMapper {
    /**
     * 根据文章ID查询标签列表
     * @param postId 文章ID
     * @return 标签列表
     */
    List<TagDTO> selectTagsByPostId(@Param("postId") Long postId);
} 