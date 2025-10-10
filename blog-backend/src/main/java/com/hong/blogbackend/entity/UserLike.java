package com.hong.blogbackend.entity;

import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@TableName("user_like")
public class UserLike {

    private Long id;

    private Long userId;

    private Integer targetType;

    private Long targetId;

    private LocalDateTime createdTime;
}