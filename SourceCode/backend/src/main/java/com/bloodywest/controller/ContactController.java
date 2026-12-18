package com.bloodywest.controller;

import com.bloodywest.dto.ContactMessageResponse;
import com.bloodywest.dto.ContactRequest;
import com.bloodywest.entity.User;
import com.bloodywest.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Controller (REST) layer: the public "Write to us" contact form endpoint. Open to anyone,
 * logged in or not (see SecurityConfig).
 */
@RestController
@RequestMapping("/api/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    // Open endpoint: works logged in or not. @AuthenticationPrincipal resolves to null
    // when the request carries no token (anonymous principal isn't a User).
    @PostMapping
    public ContactMessageResponse submit(@Valid @RequestBody ContactRequest request, @AuthenticationPrincipal User user) {
        return contactService.submit(request, user);
    }
}
