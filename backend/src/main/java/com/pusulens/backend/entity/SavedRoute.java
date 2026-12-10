package com.pusulens.backend.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.time.LocalDateTime;

@Entity
@Table(name = "saved_routes")
public class SavedRoute {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 150)
    private String name;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "route_data", nullable = false, columnDefinition = "json")
    private String routeData;

    @Column(name = "created_at", nullable = false,
            insertable = false, updatable = false)
    private LocalDateTime createdAt;

    protected SavedRoute() {
    }

    public SavedRoute(User user, String name, String routeData) {
        this.user = user;
        this.name = name;
        this.routeData = routeData;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getRouteData() {
        return routeData;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}