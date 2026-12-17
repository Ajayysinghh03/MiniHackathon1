package MiniProject.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DashboardStatsResponse {

    private long totalComplaints;
    private long pending;
    private long inProgress;
    private long resolved;
    private double resolutionPercentage;
}