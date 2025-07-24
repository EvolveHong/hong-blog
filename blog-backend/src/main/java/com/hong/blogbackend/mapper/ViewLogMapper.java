package com.hong.blogbackend.mapper;

import com.hong.blogbackend.entity.PostViewLog;
import org.apache.ibatis.annotations.Mapper;

/**
 * 文章浏览日志Mapper
 */
@Mapper
public interface ViewLogMapper {
    /**
     * 插入一条浏览日志
     * @param log 日志实体
     * @return 影响行数
     */
    int insert(PostViewLog log);
} 