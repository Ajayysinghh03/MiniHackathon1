package MiniProject.backend.service;

import MiniProject.backend.dto.ComplaintRequest;
import MiniProject.backend.dto.ComplaintResponse;

import MiniProject.backend.entity.Category;
import MiniProject.backend.entity.Complaint;
import MiniProject.backend.entity.User;

import MiniProject.backend.enums.Role;
import MiniProject.backend.enums.ComplaintStatus;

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
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;

    // 1. Submit a new complaint
    public ComplaintResponse createComplaint(
            ComplaintRequest request,
            String studentEmail) {

        User student = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Student not found"
                ));

        if (student.getRole() != Role.STUDENT) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only students can submit complaints"
            );
        }

        Category category = categoryRepository.findById(
                request.getCategoryId()
        ).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Category not found"
        ));

        Complaint complaint = new Complaint();

        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setLocation(request.getLocation());

        complaint.setStudent(student);
        complaint.setCategory(category);

        complaint.setStatus(ComplaintStatus.PENDING);

        // Generate unique complaint code
        complaint.setComplaintCode(
                "CMP-" + UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase()
        );

        Complaint savedComplaint =
                complaintRepository.save(complaint);

        return convertToResponse(savedComplaint);
    }


    // 2. Get complaints according to user role
    @Transactional(readOnly = true)
    public List<ComplaintResponse> getComplaintsForCurrentUser(
            String email,
            Role role) {

        List<Complaint> complaints;

        switch (role) {

            case ADMIN:
                // Admin can see all complaints
                complaints = complaintRepository.findAll(
                        Sort.by(Sort.Direction.DESC, "createdAt")
                );
                break;

            case STUDENT:
                // Student can see only their complaints
                complaints =
                        complaintRepository
                                .findByStudent_EmailOrderByCreatedAtDesc(
                                        email
                                );
                break;

            case STAFF:
                // Staff can see only assigned complaints
                complaints =
                        complaintRepository
                                .findByAssignedStaff_EmailOrderByCreatedAtDesc(
                                        email
                                );
                break;

            default:
                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "Invalid user role"
                );
        }

        return complaints.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }


    // 3. Get individual complaint
    @Transactional(readOnly = true)
    public ComplaintResponse getComplaintById(
            Long complaintId,
            String currentUserEmail,
            Role currentUserRole) {

        Complaint complaint = findComplaint(complaintId);

        // Admin can view any complaint
        if (currentUserRole == Role.ADMIN) {
            return convertToResponse(complaint);
        }

        // Student can view only their own complaint
        if (currentUserRole == Role.STUDENT &&
                complaint.getStudent().getEmail()
                        .equals(currentUserEmail)) {

            return convertToResponse(complaint);
        }

        // Staff can view only assigned complaints
        if (currentUserRole == Role.STAFF &&
                complaint.getAssignedStaff() != null &&
                complaint.getAssignedStaff().getEmail()
                        .equals(currentUserEmail)) {

            return convertToResponse(complaint);
        }

        throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "You are not allowed to view this complaint"
        );
    }


    // 4. Assign complaint to maintenance staff
    public ComplaintResponse assignStaff(
            Long complaintId,
            Long staffId,
            Role currentUserRole) {

        // Only admin can assign complaints
        if (currentUserRole != Role.ADMIN) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only admin can assign complaints"
            );
        }

        Complaint complaint = findComplaint(complaintId);

        User staff = userRepository.findById(staffId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Staff member not found"
                ));

        if (staff.getRole() != Role.STAFF) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not maintenance staff"
            );
        }

        complaint.setAssignedStaff(staff);

        Complaint updatedComplaint =
                complaintRepository.save(complaint);

        return convertToResponse(updatedComplaint);
    }


    // 5. Update complaint status
    public ComplaintResponse updateStatus(
            Long complaintId,
            ComplaintStatus newStatus,
            String currentUserEmail,
            Role currentUserRole) {

        Complaint complaint = findComplaint(complaintId);

        // Only admin or assigned staff can update status
        if (currentUserRole != Role.ADMIN &&
                currentUserRole != Role.STAFF) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You cannot update complaint status"
            );
        }

        // Staff can update only their assigned complaints
        if (currentUserRole == Role.STAFF) {

            if (complaint.getAssignedStaff() == null ||
                    !complaint.getAssignedStaff().getEmail()
                            .equals(currentUserEmail)) {

                throw new ResponseStatusException(
                        HttpStatus.FORBIDDEN,
                        "This complaint is not assigned to you"
                );
            }
        }

        // Allow only valid status transitions
        ComplaintStatus oldStatus = complaint.getStatus();

        boolean validTransition =
                (oldStatus == ComplaintStatus.PENDING &&
                        newStatus == ComplaintStatus.IN_PROGRESS)
                        ||
                        (oldStatus == ComplaintStatus.IN_PROGRESS &&
                                newStatus == ComplaintStatus.RESOLVED);

        if (!validTransition) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid status transition: "
                            + oldStatus + " to " + newStatus
            );
        }

        complaint.setStatus(newStatus);

        Complaint updatedComplaint =
                complaintRepository.save(complaint);

        return convertToResponse(updatedComplaint);
    }


    // Helper method: Find complaint by ID
    private Complaint findComplaint(Long complaintId) {

        return complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));
    }


    // Helper method: Convert entity into DTO
    private ComplaintResponse convertToResponse(
            Complaint complaint) {

        User staff = complaint.getAssignedStaff();

        return new ComplaintResponse(
                complaint.getId(),
                complaint.getComplaintCode(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getLocation(),
                complaint.getStatus(),

                complaint.getStudent().getId(),
                complaint.getStudent().getName(),

                staff == null ? null : staff.getId(),
                staff == null ? null : staff.getName(),

                complaint.getCategory().getId(),
                complaint.getCategory().getName(),

                complaint.getCreatedAt(),
                complaint.getUpdatedAt()
        );
    }
}