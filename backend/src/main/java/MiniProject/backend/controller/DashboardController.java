package MiniProject.backend.controller;

import MiniProject.backend.dto.DashboardStatsResponse;
import MiniProject.backend.service.DashboardService;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/complaints/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    // Admin only (enforced in SecurityConfig)
    @GetMapping
    public DashboardStatsResponse getDashboard() {
        return dashboardService.getDashboardStats();
    }
}