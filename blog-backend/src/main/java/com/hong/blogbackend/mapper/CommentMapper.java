package com.hong.blogbackend.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.hong.blogbackend.entity.Comment;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import com.hong.blogbackend.dto.CommentListItemDTO;

/**
 * 评论Mapper接口
 */
@Mapper
public interface CommentMapper extends BaseMapper<Comment> {
    /**
     * 插入评论
     * @param comment 评论实体
     * @return 影响行数
     */
    int insert(Comment comment);

    /**
     * 分页查询父评论
     * @param postId 文章ID
     * @param cursor 游标
     * @param limit 数量
     * @param userId 当前用户ID（可为null）
     * @return 父评论列表
     */
    List<CommentListItemDTO> selectParentComments(@Param("postId") Long postId, 
                                                 @Param("cursor") Long cursor, 
                                                 @Param("limit") Integer limit,
                                                 @Param("userId") Long userId);

    /**
     * 分页查询子评论（平铺所有子孙评论）
     * @param parentId 父评论ID
     * @param cursor 游标
     * @param limit 数量
     * @param userId 当前用户ID（可为null）
     * @return 子评论列表
     */
    List<CommentListItemDTO> selectReplyComments(@Param("parentId") Long parentId, 
                                                @Param("cursor") Long cursor, 
                                                @Param("limit") Integer limit,
                                                @Param("userId") Long userId);

    /**
     * 查询父评论的总回复数
     * @param parentId 父评论ID
     * @return 回复数
     */
    Integer countReplies(Long parentId);

    /**
     * 增加评论点赞数
     * @param id 评论ID
     * @return 影响行数
     */
    int incrementLikeCount(@Param("id") Long id);

    /**
     * 减少评论点赞数
     * @param id 评论ID
     * @return 影响行数
     */
    int decrementLikeCount(@Param("id") Long id);

    /**
     * 软删除评论
     * @param id 评论ID
     * @return 影响行数
     */
    int softDeleteById(@Param("id") Long id);
}
