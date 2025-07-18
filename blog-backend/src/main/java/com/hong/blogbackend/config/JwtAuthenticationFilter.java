package com.hong.blogbackend.config;

import com.hong.blogbackend.util.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;

/**
 * JWT认证过滤器
 * 从请求头中提取JWT Token并验证，设置用户认证信息
 */
@Slf4j
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Value("${app.jwt.header:Authorization}")
    private String tokenHeader;
    
    @Value("${app.jwt.prefix:Bearer }")
    private String tokenPrefix;
    
    @Override
    protected void doFilterInternal(
        HttpServletRequest request, 
        HttpServletResponse response, 
        FilterChain filterChain
    ) throws ServletException, IOException {
        
        try {
            // 1. 从请求头中获取Token
            String token = getTokenFromRequest(request);
            
            // 2. 验证Token
            if (token != null && jwtUtil.validateToken(token)) {
                // 3. 从Token中获取用户信息
                Long userId = jwtUtil.getUserIdFromToken(token);
                String username = jwtUtil.getUsernameFromToken(token);
                
                if (userId != null && username != null) {
                    // 4. 创建认证对象
                    UsernamePasswordAuthenticationToken authentication = 
                        new UsernamePasswordAuthenticationToken(
                            userId,           // principal: 用户ID
                            null,            // credentials: 不需要密码
                            new ArrayList<>() // authorities: 暂时为空，后续可扩展权限
                        );
                    
                    // 5. 设置详细信息
                    authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    
                    // 6. 设置到Security上下文
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                    
                    log.debug("JWT认证成功: userId={}, username={}", userId, username);
                }
            }
            
        } catch (Exception e) {
            log.error("JWT认证失败: {}", e.getMessage());
            SecurityContextHolder.clearContext();
        }
        
        // 7. 继续过滤器链
        filterChain.doFilter(request, response);
    }
    
    /**
     * 从请求头中提取Token
     */
    private String getTokenFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader(tokenHeader);
        
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith(tokenPrefix)) {
            return bearerToken.substring(tokenPrefix.length());
        }
        
        return null;
    }
    
    /**
     * 判断是否跳过某些路径的JWT验证
     */
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        String path = request.getRequestURI();
        
        // 跳过认证相关的API
        if (path.startsWith("/api/auth/")) {
            return true;
        }
        
        // 跳过公开的API
        if (path.startsWith("/api/posts")) {
            return true;
        }
        
        // 跳过静态资源
        if (path.startsWith("/static/") || 
            path.startsWith("/public/") || 
            path.startsWith("/favicon.ico")) {
            return true;
        }
        
        // 跳过Actuator健康检查
        if (path.startsWith("/actuator/")) {
            return true;
        }
        
        return false;
    }
} 