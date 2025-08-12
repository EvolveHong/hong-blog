package com.hong.blogbackend.mapper;

import com.hong.blogbackend.entity.UserLike;
import org.apache.ibatis.annotations.*;

@Mapper
public interface LikeMapper {

    void insertLike(UserLike userLike);

    void deleteLike(@Param("userId") Long userId, @Param("targetType") Integer targetType, @Param("targetId") Long targetId);

    int checkIfLiked(@Param("userId") Long userId, @Param("targetType") Integer targetType, @Param("targetId") Long targetId);

    int countLikes(@Param("targetType") Integer targetType, @Param("targetId") Long targetId);
}