package com.hong.blogbackend.mapper;

import com.hong.blogbackend.entity.Post;
import com.hong.blogbackend.dto.PostListDTO;
import com.hong.blogbackend.dto.PostDetailDTO;
import org.apache.ibatis.annotations.*;
import java.util.List;

/**
 * 文章Mapper接口
 */
@Mapper
public interface PostMapper {
    
    /**
     * 查询文章列表（分页）
     * @param offset 偏移量
     * @param limit 限制数量
     * @param categoryId 分类ID（可选）
     * @param keyword 关键词（可选）
     * @param sort 排序方式
     * @return 文章列表
     */
    List<PostListDTO> selectPostList(
        @Param("offset") Integer offset,
        @Param("limit") Integer limit,
        @Param("categoryId") Integer categoryId,
        @Param("keyword") String keyword,
        @Param("sort") String sort
    );
    
    /**
     * 查询文章总数
     * @param categoryId 分类ID（可选）
     * @param keyword 关键词（可选）
     * @return 总数
     */
    Long countPosts(
        @Param("categoryId") Integer categoryId,
        @Param("keyword") String keyword
    );
    
    /**
     * 根据ID查询文章详情
     * @param id 文章ID
     * @return 文章详情
     */
    PostDetailDTO selectPostById(@Param("id") Long id);
    
    /**
     * 根据ID查询文章基本信息
     * @param id 文章ID
     * @return 文章实体
     */
    @Select("SELECT * FROM post WHERE id = #{id} AND status = 1")
    Post selectById(@Param("id") Long id);
    
    /**
     * 更新文章浏览量
     * @param id 文章ID
     * @param increment 增加数量
     * @return 影响行数
     */
    @Update("UPDATE post SET view_count = view_count + #{increment} WHERE id = #{id}")
    int updateViewCount(@Param("id") Long id, @Param("increment") Integer increment);
} 