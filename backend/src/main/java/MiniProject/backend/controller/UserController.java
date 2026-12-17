package MiniProject.backend.controller;

import MiniProject.backend.dto.UserSummaryResponse;
import MiniProject.backend.service.UserService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/staff")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // Admin: list maintenance staff for the "Assign Staff" dropdown
    @GetMapping
    public List<UserSummaryResponse> staff() {
        return userService.getAllStaff();
    }
}