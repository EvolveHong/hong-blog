package com.hong.blogbackend.controller;

import com.hong.blogbackend.common.ApiResponse;
import com.hong.blogbackend.dto.LikeRequest;
import com.hong.blogbackend.service.LikeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/likes")
public class LikeController {

    @Autowired
    private LikeService likeService;

    

    @GetMapping("/count")
    public ApiResponse getLikeCount(@RequestParam Integer targetType, @RequestParam Long targetId) {
        int count = likeService.getLikeCount(targetType, targetId);
        return ApiResponse.success(count);
    }

    @GetMapping("/status")
    public ApiResponse isLiked(@RequestParam Long userId, @RequestParam Integer targetType, @RequestParam Long targetId) {
        boolean liked = likeService.isLiked(userId, targetType, targetId);
        return ApiResponse.success(liked);
    }

    @PostMapping("/toggle")
    public ApiResponse toggleLike(@Valid @RequestBody LikeRequest request) {
        boolean isNowLiked = likeService.toggleLike(request.getUserId(), request.getTargetType(), request.getTargetId());
        int count = likeService.getLikeCount(request.getTargetType(), request.getTargetId());
        Map<String, Object> result = new HashMap<>();
        result.put("isLiked", isNowLiked);
        result.put("likeCount", count);
        return ApiResponse.success(result);
    }
}