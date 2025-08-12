package com.hong.blogbackend.dto;

import lombok.Data;

import jakarta.validation.constraints.NotNull;

@Data
public class LikeRequest {

    @NotNull
    private Long userId;

    @NotNull
    private Integer targetType;

    @NotNull
    private Long targetId;
}