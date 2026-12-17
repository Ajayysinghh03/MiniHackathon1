package MiniProject.backend.dto;

import MiniProject.backend.enums.ComplaintStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class ComplaintResponse {

    private Long id;
    private String complaintCode;
    private String title;
    private String description;
    private String location;
    private ComplaintStatus status;
    private String resolutionRemarks;

    private Long studentId;
    private String studentName;

    private Long assignedStaffId;
    private String assignedStaffName;

    private Long categoryId;
    private String categoryName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}