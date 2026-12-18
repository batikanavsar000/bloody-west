package com.bloodywest.repository;

import com.bloodywest.entity.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Repository (Spring Data JPA): database access for contact messages, with helpers for the
 * Backstage admin "unreplied" filter.
 */
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {

    List<ContactMessage> findByReplyTextIsNullOrderByCreatedAtDesc();

    List<ContactMessage> findAllByOrderByCreatedAtDesc();
}
