package MiniProject.backend.service;

import MiniProject.backend.dto.ComplaintRequest;
import MiniProject.backend.dto.ComplaintResponse;
import MiniProject.backend.entity.Category;
import MiniProject.backend.entity.Complaint;
import MiniProject.backend.entity.User;
import MiniProject.backend.enums.ComplaintStatus;
import MiniProject.backend.enums.Role;
import MiniProject.backend.repository.CategoryRepository;
import MiniProject.backend.repository.ComplaintRepository;
import MiniProject.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;

    @Transactional
    public ComplaintResponse createComplaint(ComplaintRequest request, String studentEmail) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));

        if (student.getRole() != Role.STUDENT) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only students can submit complaints");
        }

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Category not found"));

        Complaint complaint = new Complaint();
        complaint.setTitle(request.getTitle().trim());
        complaint.setDescription(request.getDescription().trim());
        complaint.setLocation(request.getLocation().trim());
        complaint.setStudent(student);
        complaint.setCategory(category);
        complaint.setStatus(ComplaintStatus.PENDING);
        complaint.setComplaintCode("CMP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());

        return convertToResponse(complaintRepository.save(complaint));
    }

    @Transactional(readOnly = true)
    public List<ComplaintResponse> getComplaintsForCurrentUser(String email, Role role) {

        List<Complaint> complaints = switch (role) {
            case ADMIN -> complaintRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
            case STUDENT -> complaintRepository.findByStudent_EmailOrderByCreatedAtDesc(email);
            case STAFF -> complaintRepository.findByAssignedStaff_EmailOrderByCreatedAtDesc(email);
        };

        return complaints.stream().map(this::convertToResponse).toList();
    }

    @Transactional(readOnly = true)
    public ComplaintResponse getComplaintById(Long complaintId, String email, Role role) {

        Complaint complaint = findComplaint(complaintId);

        boolean allowed = role == Role.ADMIN
                || (role == Role.STUDENT && complaint.getStudent().getEmail().equals(email))
                || (role == Role.STAFF && complaint.getAssignedStaff() != null
                && complaint.getAssignedStaff().getEmail().equals(email));

        if (!allowed) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You are not allowed to view this complaint");
        }
        return convertToResponse(complaint);
    }

    @Transactional
    public ComplaintResponse assignStaff(Long complaintId, Long staffId, Role role) {

        if (role != Role.ADMIN) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only admin can assign complaints");
        }

        Complaint complaint = findComplaint(complaintId);

        if (complaint.getStatus() == ComplaintStatus.RESOLVED) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Complaint is already resolved");
        }

        User staff = userRepository.findById(staffId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Staff member not found"));

        if (staff.getRole() != Role.STAFF) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Selected user is not maintenance staff");
        }

        complaint.setAssignedStaff(staff);
        return convertToResponse(complaintRepository.save(complaint));
    }

    @Transactional
    public ComplaintResponse updateStatus(Long complaintId, ComplaintStatus newStatus, String remarks,
                                        String email, Role role) {

        if (role != Role.ADMIN && role != Role.STAFF) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot update complaint status");
        }

        Complaint complaint = findComplaint(complaintId);

        if (role == Role.STAFF && (complaint.getAssignedStaff() == null
                || !complaint.getAssignedStaff().getEmail().equals(email))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This complaint is not assigned to you");
        }

        ComplaintStatus old = complaint.getStatus();
        boolean valid = (old == ComplaintStatus.PENDING && newStatus == ComplaintStatus.IN_PROGRESS)
                || (old == ComplaintStatus.IN_PROGRESS && newStatus == ComplaintStatus.RESOLVED)
                || (old == ComplaintStatus.IN_PROGRESS && newStatus == ComplaintStatus.PENDING);

        if (!valid) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Invalid status transition: " + old + " to " + newStatus);
        }

        if (newStatus == ComplaintStatus.IN_PROGRESS && complaint.getAssignedStaff() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Assign a staff member before starting work");
        }

        if (old == ComplaintStatus.IN_PROGRESS && newStatus == ComplaintStatus.PENDING
                && (remarks == null || remarks.isBlank())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Remarks are required when marking a complaint as pending");
        }

        complaint.setStatus(newStatus);
        if (remarks != null && !remarks.isBlank()) {
            complaint.setResolutionRemarks(remarks.trim());
        }

        return convertToResponse(complaintRepository.save(complaint));
    }

    private Complaint findComplaint(Long id) {
        return complaintRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Complaint not found"));
    }

    private ComplaintResponse convertToResponse(Complaint c) {
        User staff = c.getAssignedStaff();
        return new ComplaintResponse(
                c.getId(), c.getComplaintCode(), c.getTitle(), c.getDescription(), c.getLocation(),
                c.getStatus(), c.getResolutionRemarks(),
                c.getStudent().getId(), c.getStudent().getName(),
                staff == null ? null : staff.getId(),
                staff == null ? null : staff.getName(),
                c.getCategory().getId(), c.getCategory().getName(),
                c.getCreatedAt(), c.getUpdatedAt());
    }
}