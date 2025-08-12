package com.hong.blogbackend.service.impl;

import com.hong.blogbackend.entity.UserLike;
import com.hong.blogbackend.mapper.CommentMapper;
import com.hong.blogbackend.mapper.LikeMapper;
import com.hong.blogbackend.mapper.PostMapper;
import com.hong.blogbackend.service.LikeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class LikeServiceImpl implements LikeService {

    @Autowired
    private LikeMapper likeMapper;

    @Autowired
    private PostMapper postMapper;

    @Autowired
    private CommentMapper commentMapper;

    @Override
    public boolean toggleLike(Long userId, Integer targetType, Long targetId) {
        boolean currentlyLiked = isLiked(userId, targetType, targetId);
        if (currentlyLiked) {
            likeMapper.deleteLike(userId, targetType, targetId);
            updateLikeCount(targetType, targetId, -1);
        } else {
            UserLike userLike = new UserLike();
            userLike.setUserId(userId);
            userLike.setTargetType(targetType);
            userLike.setTargetId(targetId);
            userLike.setCreatedTime(LocalDateTime.now());
            likeMapper.insertLike(userLike);
            updateLikeCount(targetType, targetId, 1);
        }
        return !currentlyLiked;
    }

    private void updateLikeCount(Integer targetType, Long targetId, int delta) {
        if (targetType == 1) { // post
            if (delta > 0) {
                postMapper.incrementLikeCount(targetId);
            } else {
                postMapper.decrementLikeCount(targetId);
            }
        } else if (targetType == 2) { // comment
            if (delta > 0) {
                commentMapper.incrementLikeCount(targetId);
            } else {
                commentMapper.decrementLikeCount(targetId);
            }
        }
    }

    @Override
    public boolean isLiked(Long userId, Integer targetType, Long targetId) {
        return likeMapper.checkIfLiked(userId, targetType, targetId) > 0;
    }

    @Override
    public int getLikeCount(Integer targetType, Long targetId) {
        return likeMapper.countLikes(targetType, targetId);
    }
}