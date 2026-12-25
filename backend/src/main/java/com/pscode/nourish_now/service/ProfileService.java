package com.pscode.nourish_now.service;

import com.pscode.nourish_now.entity.UserProfile;
import com.pscode.nourish_now.entity.Users;
import com.pscode.nourish_now.repository.ProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.security.core.Authentication;
import com.pscode.nourish_now.entity.Users;

import java.io.IOException;
import java.util.Set;

@Service
public class ProfileService {

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private UserService userService;

    public UserProfile getProfile(String profileName) {
        return profileRepository.findByName(profileName);
    }

    private Users getUserById(Long id) {
        return userService.findUserById(id);
    }


    private static final long MAX_PROFILE_IMAGE_BYTES = 5L * 1024 * 1024;
    private static final Set<String> ALLOWED_TYPES = Set.of("image/jpeg", "image/png");

    public UserProfile saveProfile(MultipartFile file, Authentication authentication) throws IOException {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Profile image is required");
        }
        if (file.getSize() > MAX_PROFILE_IMAGE_BYTES) {
            throw new IllegalArgumentException("Profile image exceeds 5 MB");
        }
        if (!ALLOWED_TYPES.contains(file.getContentType())) {
            throw new IllegalArgumentException("Only JPEG and PNG images are allowed");
        }
        byte[] bytes = file.getBytes();
        if (!isPng(bytes) && !isJpeg(bytes)) {
            throw new IllegalArgumentException("File content is not a valid JPEG or PNG image");
        }
        Users user = userService.fetchByUsername(authentication.getName());
        if (user == null) {
            throw new IllegalArgumentException("Authenticated user was not found");
        }
        UserProfile profile =
                UserProfile.builder()
                        .profileName(file.getOriginalFilename())
                        .profileType(file.getContentType())
                        .profileImageDate(bytes)
                        .users(user)
                        .build();
        return profileRepository.save(profile);
    }

    private boolean isPng(byte[] bytes) {
        return bytes.length >= 8
                && bytes[0] == (byte) 0x89
                && bytes[1] == 0x50
                && bytes[2] == 0x4E
                && bytes[3] == 0x47
                && bytes[4] == 0x0D
                && bytes[5] == 0x0A
                && bytes[6] == 0x1A
                && bytes[7] == 0x0A;
    }

    private boolean isJpeg(byte[] bytes) {
        return bytes.length >= 3
                && bytes[0] == (byte) 0xFF
                && bytes[1] == (byte) 0xD8
                && bytes[2] == (byte) 0xFF;
    }
}
