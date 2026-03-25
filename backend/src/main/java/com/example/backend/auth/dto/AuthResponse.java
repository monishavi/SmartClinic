package com.example.backend.auth.dto;

import com.example.backend.auth.UserAccount;

public record AuthResponse(
    Long id,
    String fullName,
    String username,
    String role
) {
    public static AuthResponse from(UserAccount userAccount) {
        return new AuthResponse(
            userAccount.getId(),
            userAccount.getFullName(),
            userAccount.getUsername(),
            userAccount.getRole().name()
        );
    }
}
