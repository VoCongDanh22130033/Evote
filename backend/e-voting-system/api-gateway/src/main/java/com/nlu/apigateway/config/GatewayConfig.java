package com.nlu.apigateway.config;
import com.nlu.apigateway.filter.JwtAuthenticationFilter;
import com.nlu.apigateway.filter.LoggingFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

  @Autowired
  private JwtAuthenticationFilter jwtFilter;

  @Autowired
  private LoggingFilter loggingFilter;

  @Bean
  public RouteLocator routes(RouteLocatorBuilder builder) {
    return builder.routes()

        .route("auth-service", r -> r
            .path("/auth/**")
            .uri("http://localhost:8081")
        )

        .route("voter-service", r -> r
            .path("/voter/**")
            .filters(f -> f.filter((GatewayFilter) jwtFilter)) // ✅ FIX
            .uri("http://localhost:8082")
        )

        .build();
  }
}