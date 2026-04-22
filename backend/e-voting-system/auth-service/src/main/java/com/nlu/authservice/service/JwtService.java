package com.nlu.authservice.service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.util.Date;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;




@Service
public class JwtService {

  @Value("${jwt.secret}")
  private String secret;
  ///  phần quyền
  public String generateToken(String username, String role) {
    return Jwts.builder()
        .setSubject(username)
        .claim("role", role) // 🔥 thêm role
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + 86400000))
        .signWith(Keys.hmacShaKeyFor(secret.getBytes()))
        .compact();
  }
  public String extractUsername(String token) {
    return Jwts.parserBuilder()
        .setSigningKey(Keys.hmacShaKeyFor(secret.getBytes())) // Nên dùng Keys tương tự lúc tạo
        .build()
        .parseClaimsJws(token)
        .getBody()
        .getSubject();
  }
}