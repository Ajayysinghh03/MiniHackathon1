package MiniProject.backend.controller;

import MiniProject.backend.dto.AssignComplaintRequest;
import MiniProject.backend.dto.ComplaintRequest;
import MiniProject.backend.dto.ComplaintResponse;
import MiniProject.backend.dto.StatusUpdateRequest;
import MiniProject.backend.enums.Role;
import MiniProject.backend.service.ComplaintService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
public class ComplaintController {

    private final ComplaintService complaintService;

    // Student submits a complaint
    @PostMapping
    public ResponseEntity<ComplaintResponse> create(@Valid @RequestBody ComplaintRequest request,
                                                    Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(complaintService.createComplaint(request, auth.getName()));
    }

    // Admin: all complaints. Student: own complaints. Staff: assigned complaints.
    @GetMapping
    public List<ComplaintResponse> list(Authentication auth) {
        return complaintService.getComplaintsForCurrentUser(auth.getName(), roleOf(auth));
    }

    @GetMapping("/{id}")
    public ComplaintResponse getById(@PathVariable Long id, Authentication auth) {
        return complaintService.getComplaintById(id, auth.getName(), roleOf(auth));
    }

    // Admin or assigned staff: PENDING -> IN_PROGRESS -> RESOLVED
    @PutMapping("/{id}/status")
    public ComplaintResponse updateStatus(@PathVariable Long id,
                                          @Valid @RequestBody StatusUpdateRequest request,
                                          Authentication auth) {
        return complaintService.updateStatus(id, request.getStatus(), request.getRemarks(),
                auth.getName(), roleOf(auth));
    }

    // Admin assigns a complaint to maintenance staff
    @PutMapping("/{id}/assign")
    public ComplaintResponse assign(@PathVariable Long id,
                                    @Valid @RequestBody AssignComplaintRequest request,
                                    Authentication auth) {
        return complaintService.assignStaff(id, request.getStaffId(), roleOf(auth));
    }

    private Role roleOf(Authentication auth) {
        String authority = auth.getAuthorities().iterator().next().getAuthority();
        return Role.valueOf(authority.replace("ROLE_", ""));
    }
}