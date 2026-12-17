package MiniProject.backend.service;

import MiniProject.backend.dto.UserSummaryResponse;
import MiniProject.backend.entity.User;
import MiniProject.backend.enums.Role;
import MiniProject.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    // Get all maintenance staff
    public List<UserSummaryResponse> getAllStaff() {

        List<User> staffMembers =
                userRepository.findAllByRole(Role.STAFF);

        return staffMembers.stream()
                .map(user -> new UserSummaryResponse(
                        user.getId(),
                        user.getName(),
                        user.getEmail()
                ))
                .toList();
    }

    // Get user by ID
    public User getUserById(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                ));
    }
}