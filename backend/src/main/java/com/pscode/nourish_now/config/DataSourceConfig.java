package com.pscode.nourish_now.config;

import com.zaxxer.hikari.HikariDataSource;
import jakarta.annotation.Nullable;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.boot.autoconfigure.condition.ConditionalOnExpression;
import org.springframework.core.env.Environment;

import javax.sql.DataSource;
import java.net.URI;

@Configuration
public class DataSourceConfig {

    @Bean
    @ConditionalOnExpression("'${SPRING_DATASOURCE_URL:}'!='' or '${spring.datasource.url:}'!=''")
    @Primary
    public DataSource dataSource(Environment env) {
        String raw = firstNonNull(env.getProperty("SPRING_DATASOURCE_URL"), env.getProperty("spring.datasource.url"));
        String username = firstNonNull(env.getProperty("SPRING_DATASOURCE_USERNAME"), env.getProperty("spring.datasource.username"));
        String password = firstNonNull(env.getProperty("SPRING_DATASOURCE_PASSWORD"), env.getProperty("spring.datasource.password"));
        String driver = firstNonNull(env.getProperty("SPRING_DATASOURCE_DRIVER"), env.getProperty("spring.datasource.driver-class-name"));

        HikariDataSource ds = new HikariDataSource();

        if (raw != null) {
            try {
                Normalized n = normalizePostgresUrl(raw);
                ds.setJdbcUrl(n.jdbcUrl);
                if (n.username != null && !n.username.isEmpty()) ds.setUsername(n.username);
                else if (username != null) ds.setUsername(username);
                if (n.password != null && !n.password.isEmpty()) ds.setPassword(n.password);
                else if (password != null) ds.setPassword(password);
            } catch (Exception e) {
                // fallback: if normalization fails, pass through or prepend jdbc: if missing
                String jdbc = raw.startsWith("jdbc:") ? raw : "jdbc:postgresql://" + raw;
                ds.setJdbcUrl(jdbc);
                if (username != null) ds.setUsername(username);
                if (password != null) ds.setPassword(password);
            }
        } else {
            // no URL provided — rely on Spring Boot defaults (leave DataSource unset)
        }

        if (driver != null && !driver.isEmpty()) ds.setDriverClassName(driver);

        return ds;
    }

    static class Normalized {
        final String jdbcUrl;
        final String username;
        final String password;

        Normalized(String jdbcUrl, String username, String password) {
            this.jdbcUrl = jdbcUrl;
            this.username = username;
            this.password = password;
        }
    }

    private Normalized normalizePostgresUrl(String raw) throws Exception {
        String trimmed = raw.trim();
        if (trimmed.startsWith("jdbc:")) {
            return new Normalized(trimmed, null, null);
        }

        // Accept forms: postgresql://user:pass@host:port/dbname and postgres://...
        if (trimmed.startsWith("postgresql://") || trimmed.startsWith("postgres://")) {
            URI uri = new URI(trimmed);
            String userInfo = uri.getUserInfo();
            String user = null;
            String pass = null;
            if (userInfo != null) {
                int idx = userInfo.indexOf(":");
                if (idx >= 0) {
                    user = userInfo.substring(0, idx);
                    pass = userInfo.substring(idx + 1);
                } else {
                    user = userInfo;
                }
            }
            String host = uri.getHost();
            int port = uri.getPort();
            String path = uri.getPath();
            String query = uri.getQuery();

            StringBuilder sb = new StringBuilder();
            sb.append("jdbc:postgresql://");
            if (host != null) sb.append(host);
            if (port != -1) sb.append(":" + port);
            if (path != null && !path.isEmpty()) sb.append(path);
            if (query != null && !query.isEmpty()) sb.append("?" + query);

            return new Normalized(sb.toString(), user, pass);
        }

        // Accept host/db or host:port/db forms — prepend jdbc:postgresql://
        if (!trimmed.contains("://")) {
            String jdbc = "jdbc:postgresql://" + trimmed;
            return new Normalized(jdbc, null, null);
        }

        // Unknown form — return as-is with jdbc: prefix
        return new Normalized(trimmed.startsWith("jdbc:") ? trimmed : "jdbc:postgresql://" + trimmed, null, null);
    }

    private static String firstNonNull(@Nullable String a, @Nullable String b) {
        return a != null && !a.isEmpty() ? a : b;
    }
}
