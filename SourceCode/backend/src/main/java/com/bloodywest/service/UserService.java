package com.bloodywest.service;

import com.bloodywest.entity.User;
import com.bloodywest.entity.enums.Role;
import com.bloodywest.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Service layer: finds or creates the local User row for a verified Firebase sign-in, and
 * decides ADMIN vs USER role from the app.admin-emails setting - the role is never taken
 * from the client.
 */
@Service
public class UserService {

    private final UserRepository userRepository;
    private final Set<String> adminEmails;

    public UserService(UserRepository userRepository, @Value("${app.admin-emails}") String adminEmailsProperty) {
        this.userRepository = userRepository;
        this.adminEmails = Arrays.stream(adminEmailsProperty.split(","))
                .map(String::trim)
                .map(String::toLowerCase)
                .collect(Collectors.toSet());
    }

    /**
     * Finds the user by Firebase UID, or creates it on first sign-in.
     * Called by FirebaseJwtAuthenticationConverter with the uid/email from the verified ID token.
     */
    public User findOrCreateByFirebaseAuth(String firebaseUid, String email, String displayName) {
        return userRepository.findByFirebaseUid(firebaseUid)
                .orElseGet(() -> {
                    User user = new User();
                    user.setFirebaseUid(firebaseUid);
                    user.setEmail(email);
                    user.setDisplayName(displayName);
                    user.setRole(adminEmails.contains(email.toLowerCase()) ? Role.ADMIN : Role.USER);
                    return userRepository.save(user);
                });
    }
}
