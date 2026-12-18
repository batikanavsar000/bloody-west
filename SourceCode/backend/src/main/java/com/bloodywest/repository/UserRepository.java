package com.bloodywest.repository;

import com.bloodywest.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Repository (Spring Data JPA): database access for users, keyed by their Firebase UID so a
 * returning user is recognized on every sign-in.
 */
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByFirebaseUid(String firebaseUid);
}
