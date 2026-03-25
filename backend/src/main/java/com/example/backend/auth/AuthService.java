package com.example.backend.auth;

import com.example.backend.auth.dto.AuthRequest;
import com.example.backend.auth.dto.AuthResponse;
import com.example.backend.auth.dto.RegisterRequest;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserAccountRepository userAccountRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(UserAccountRepository userAccountRepository) {
        this.userAccountRepository = userAccountRepository;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String normalizedUsername = request.username().trim().toLowerCase();

        if (userAccountRepository.existsByUsernameIgnoreCase(normalizedUsername)) {
            throw new IllegalStateException("Username is already taken.");
        }

        UserAccount userAccount = new UserAccount(
            request.fullName().trim(),
            normalizedUsername,
            passwordEncoder.encode(request.password()),
            request.role()
        );

        return AuthResponse.from(userAccountRepository.save(userAccount));
    }

    @Transactional(readOnly = true)
    public AuthResponse login(AuthRequest request) {
        UserAccount userAccount = userAccountRepository.findByUsernameIgnoreCase(request.username().trim())
            .orElseThrow(() -> new IllegalStateException("Invalid username or password."));

        if (!passwordEncoder.matches(request.password(), userAccount.getPasswordHash())) {
            throw new IllegalStateException("Invalid username or password.");
        }

        return AuthResponse.from(userAccount);
    }
}
