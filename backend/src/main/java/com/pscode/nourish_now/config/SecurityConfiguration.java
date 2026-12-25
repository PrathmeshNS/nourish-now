package com.pscode.nourish_now.config;

import com.pscode.nourish_now.filter.JwtFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;


@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfiguration {

    private final String frontendOrigin = System.getenv().getOrDefault("APP_FRONTEND_ORIGIN", "http://localhost:4200");

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtFilter filter;
    
    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http, JwtFilter jwtFilter) throws Exception {
        return http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/login", "/login/**", "/ngo/register", "/hotel/register", "/donation/**",
                                "/user/no-of-ngo", "/user/no-of-hotel", "/user/no-of-active-ngo", "/user/no-of-active-hotel").permitAll()
                        .requestMatchers("/admin/**").hasAuthority("ROLE_ADMIN")
                        .requestMatchers("/ngo/**").hasAuthority("ROLE_NGO")
                        .requestMatchers("/hotel/**").hasAuthority("ROLE_HOTEL")
                        .requestMatchers("/available-food/add-available-food").hasAuthority("ROLE_HOTEL")
                        .requestMatchers("/temporary-meal-details/add-temporary-data").hasAuthority("ROLE_NGO")
                        .requestMatchers("/temporary-meal-details/get-ngo-booked-meal/**").hasAuthority("ROLE_NGO")
                        .requestMatchers("/temporary-meal-details/get-hotel-booked-meal/**").hasAuthority("ROLE_HOTEL")
                        .requestMatchers("/temporary-meal-details/approve-food/**", "/temporary-meal-details/reject-food/**")
                        .hasAuthority("ROLE_HOTEL")
                        .requestMatchers("/temporary-meal-details/get-all-meal").hasAuthority("ROLE_ADMIN")
                        .requestMatchers("/history/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_NGO", "ROLE_HOTEL")
                        .requestMatchers("/user/**", "/available-food/**")
                        .hasAnyAuthority("ROLE_ADMIN", "ROLE_NGO", "ROLE_HOTEL")
                        .anyRequest().authenticated())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .addFilterBefore(filter, UsernamePasswordAuthenticationFilter.class)
                .logout(logout -> logout.logoutSuccessUrl("/login?logout"))
                .build();
    }

    @Bean
    AuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setPasswordEncoder(encoder());
        provider.setUserDetailsService(userDetailsService);
        return provider;
    }

    @Bean
    AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }

    @Bean
    PasswordEncoder encoder() {
        return new BCryptPasswordEncoder(12);
    }


    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of(frontendOrigin));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
//        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
