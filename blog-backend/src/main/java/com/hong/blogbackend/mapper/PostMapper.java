package com.hong.blogbackend.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hong.blogbackend.dto.PostListDTO;
import com.hong.blogbackend.dto.PostDetailDTO;
import com.hong.blogbackend.entity.Post;
import org.apache.ibatis.annotations.*;
import java.util.List;

/**
 * 文章Mapper接口
 */
@Mapper
public interface PostMapper extends BaseMapper<Post> {
    
    /**
     * 查询文章列表（分页）
     * @param offset 偏移量
     * @param limit 限制数量
     * @param categoryId 分类ID（可选）
     * @param keyword 关键词（可选）
     * @param sort 排序方式
     * @param userId 当前用户ID（可为null）
     * @return 文章列表
     */
    List<PostListDTO> selectPostList(
        @Param("offset") Integer offset,
        @Param("limit") Integer limit,
        @Param("categoryId") Integer categoryId,
        @Param("keyword") String keyword,
        @Param("sort") String sort,
        @Param("userId") Long userId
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
    PostDetailDTO selectPostById(@Param("id") Long id, @Param("userId") Long userId);

    /**
     * 增加文章浏览量
     * @param id 文章ID
     * @return 影响行数
     */
    int incrementViewCount(@Param("id") Long id);

    /**
     * 增加文章评论数
     * @param id 文章ID
     * @return 影响行数
     */
    int incrementCommentCount(@Param("id") Long id);

    /**
     * 减少文章评论数
     * @param id 文章ID
     * @return 影响行数
     */
    int decrementCommentCount(@Param("id") Long id);

    /**
     * 增加文章点赞数
     * @param id 文章ID
     * @return 影响行数
     */
    int incrementLikeCount(@Param("id") Long id);

    /**
     * 减少文章点赞数
     * @param id 文章ID
     * @return 影响行数
     */
    int decrementLikeCount(@Param("id") Long id);
}