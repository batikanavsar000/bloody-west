package com.bloodywest.service;

import com.bloodywest.dto.ContactMessageResponse;
import com.bloodywest.dto.ContactRequest;
import com.bloodywest.entity.ContactMessage;
import com.bloodywest.entity.User;
import com.bloodywest.exception.ResourceNotFoundException;
import com.bloodywest.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

/**
 * Service layer: business logic for the contact form, including the Backstage admin
 * "reply" flow.
 */
@Service
public class ContactService {

    private final ContactMessageRepository contactMessageRepository;

    public ContactService(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    public ContactMessageResponse submit(ContactRequest request, User user) {
        ContactMessage message = new ContactMessage();
        message.setUser(user);
        message.setName(request.name());
        message.setEmail(request.email());
        message.setSubject(request.subject());
        message.setMessage(request.message());

        return toResponse(contactMessageRepository.save(message));
    }

    public List<ContactMessageResponse> findForAdmin(String status) {
        List<ContactMessage> messages = "unreplied".equalsIgnoreCase(status)
                ? contactMessageRepository.findByReplyTextIsNullOrderByCreatedAtDesc()
                : contactMessageRepository.findAllByOrderByCreatedAtDesc();

        return messages.stream().map(this::toResponse).toList();
    }

    public ContactMessageResponse reply(Long messageId, String replyText) {
        ContactMessage message = contactMessageRepository.findById(messageId)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found: " + messageId));

        message.setReplyText(replyText);
        message.setRepliedAt(Instant.now());

        return toResponse(contactMessageRepository.save(message));
    }

    private ContactMessageResponse toResponse(ContactMessage message) {
        return new ContactMessageResponse(
                message.getId(),
                message.getName(),
                message.getEmail(),
                message.getSubject(),
                message.getMessage(),
                message.getReplyText(),
                message.getCreatedAt(),
                message.getRepliedAt()
        );
    }
}
