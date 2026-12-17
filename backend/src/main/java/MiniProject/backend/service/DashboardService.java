package MiniProject.backend.service;

import MiniProject.backend.dto.DashboardStatsResponse;
import MiniProject.backend.enums.ComplaintStatus;
import MiniProject.backend.repository.ComplaintRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ComplaintRepository complaintRepository;

    public DashboardStatsResponse getDashboardStats() {

        // Total complaints
        long total = complaintRepository.count();

        // Count based on status
        long pending = complaintRepository.countByStatus(
                ComplaintStatus.PENDING
        );

        long inProgress = complaintRepository.countByStatus(
                ComplaintStatus.IN_PROGRESS
        );

        long resolved = complaintRepository.countByStatus(
                ComplaintStatus.RESOLVED
        );

        // Calculate resolution percentage
        double resolutionPercentage = 0.0;

        if (total > 0) {
            resolutionPercentage =
                    Math.round((resolved * 10000.0) / total) / 100.0;
        }

        return new DashboardStatsResponse(
                total,
                pending,
                inProgress,
                resolved,
                resolutionPercentage
        );
    }
}