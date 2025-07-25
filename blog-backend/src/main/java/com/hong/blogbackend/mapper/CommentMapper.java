package com.hong.blogbackend.mapper;

import com.hong.blogbackend.entity.Comment;
import org.apache.ibatis.annotations.Mapper;

/**
 * 评论Mapper接口
 */
@Mapper
public interface CommentMapper {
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
     * @return 父评论列表
     */
    java.util.List<com.hong.blogbackend.dto.CommentListItemDTO> selectParentComments(Long postId, Long cursor, Integer limit);

    /**
     * 分页查询子评论
     * @param parentId 父评论ID
     * @param cursor 游标
     * @param limit 数量
     * @return 子评论列表
     */
    java.util.List<com.hong.blogbackend.dto.CommentListItemDTO> selectReplyComments(Long parentId, Long cursor, Integer limit);

    /**
     * 查询父评论的总回复数
     * @param parentId 父评论ID
     * @return 回复数
     */
    Integer countReplies(Long parentId);
}
