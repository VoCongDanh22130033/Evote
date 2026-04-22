package com.nlu.authservice.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
public class JwtAuthenticationFilter implements GatewayFilter {

  @Value("${jwt.secret}")
  private String secret;

  @Override
  public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {

    String authHeader = exchange.getRequest()
        .getHeaders()
        .getFirst("Authorization");

    // ❌ Không có token
    if (authHeader == null || !authHeader.startsWith("Bearer ")) {
      exchange.getResponse().setStatusCode(
          org.springframework.http.HttpStatus.UNAUTHORIZED
      );
      return exchange.getResponse().setComplete();
    }

    String token = authHeader.substring(7);

    try {
      Claims claims = Jwts.parserBuilder()
          .setSigningKey(secret.getBytes())
          .build()
          .parseClaimsJws(token)
          .getBody();

      String username = claims.getSubject();
      String role = claims.get("role", String.class);

      // 🔥 inject xuống service
      var newRequest = exchange.getRequest().mutate()
          .header("X-User", username)
          .header("X-Role", role)
          .build();

      return chain.filter(exchange.mutate()
          .request(newRequest)
          .build());

    } catch (Exception e) {
      exchange.getResponse().setStatusCode(
          org.springframework.http.HttpStatus.UNAUTHORIZED
      );
      return exchange.getResponse().setComplete();
    }
  }
}