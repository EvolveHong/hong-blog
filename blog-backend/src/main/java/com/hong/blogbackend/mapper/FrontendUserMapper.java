package com.hong.blogbackend.mapper;

import com.hong.blogbackend.entity.FrontendUser;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 前台用户Mapper接口
 */
@Mapper
public interface FrontendUserMapper {
    
    /**
     * 根据用户名查询用户
     */
    FrontendUser findByUsername(@Param("username") String username);
    
    /**
     * 根据邮箱查询用户
     */
    FrontendUser findByEmail(@Param("email") String email);
    
    /**
     * 根据用户名或邮箱查询用户
     */
    FrontendUser findByUsernameOrEmail(@Param("account") String account);
    
    /**
     * 根据ID查询用户
     */
    FrontendUser findById(@Param("id") Long id);
    
    /**
     * 插入新用户
     */
    int insert(FrontendUser user);
    
    /**
     * 更新用户信息
     */
    int updateById(FrontendUser user);
    
    /**
     * 更新最后登录时间
     */
    int updateLastLoginTime(@Param("id") Long id);
    
    /**
     * 检查用户名是否存在
     */
    int countByUsername(@Param("username") String username);
    
    /**
     * 检查邮箱是否存在
     */
    int countByEmail(@Param("email") String email);
    
    /**
     * 根据ID删除用户（软删除，更新状态）
     */
    int deleteById(@Param("id") Long id);

    /**
     * 根据ID查询用户名和头像
     * @param id 用户ID
     * @return 用户信息
     */
    com.hong.blogbackend.dto.CommentUserInfoDTO selectUserInfoById(Long id);
} 