package com.hong.blogbackend.mapper;

import com.hong.blogbackend.dto.TagDTO;
import org.apache.ibatis.annotations.*;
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
    @Select("""
        SELECT t.id, t.name, t.color 
        FROM tag t 
        INNER JOIN post_tag pt ON t.id = pt.tag_id 
        WHERE pt.post_id = #{postId}
        ORDER BY pt.id
        """)
    List<TagDTO> selectTagsByPostId(@Param("postId") Long postId);
} 