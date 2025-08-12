package com.hong.blogbackend.service;

public interface LikeService {

    boolean toggleLike(Long userId, Integer targetType, Long targetId);

    boolean isLiked(Long userId, Integer targetType, Long targetId);

    int getLikeCount(Integer targetType, Long targetId);
}