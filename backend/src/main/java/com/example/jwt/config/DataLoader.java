package com.example.jwt.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.jwt.entity.User;
import com.example.jwt.repository.UserRepository;

import jakarta.annotation.PostConstruct;

@Component
public class DataLoader {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @PostConstruct
    public void loadAdmin() {

        if (userRepository.findByUsername("admin@gmail.com").isPresent()) {
            return; 
        }

        User admin = new User();
        admin.setUsername("admin@gmail.com");
        admin.setPassword(passwordEncoder.encode("admin123"));
        admin.setRole("ROLE_ADMIN");

        userRepository.save(admin);
    }

}

