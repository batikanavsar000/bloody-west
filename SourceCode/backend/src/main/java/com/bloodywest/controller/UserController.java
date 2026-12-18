package com.bloodywest.controller;

import com.bloodywest.dto.UserResponse;
import com.bloodywest.entity.User;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controller (REST) layer: returns the signed-in user's own profile and role, built from
 * the verified Firebase token (see FirebaseJwtAuthenticationConverter).
 */
@RestController
@RequestMapping("/api/me")
public class UserController {

    @GetMapping
    public UserResponse getMe(@AuthenticationPrincipal User user) {
        return new UserResponse(user.getId(), user.getEmail(), user.getDisplayName(), user.getRole().name());
    }
}
