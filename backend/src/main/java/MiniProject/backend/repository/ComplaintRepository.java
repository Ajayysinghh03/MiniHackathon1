package MiniProject.backend.repository;

import MiniProject.backend.entity.Complaint;
import MiniProject.backend.entity.User;
import MiniProject.backend.enums.ComplaintStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    Optional<Complaint> findByComplaintCode(String complaintCode);

    boolean existsByComplaintCode(String complaintCode);

    List<Complaint> findByStudent(User student);

    List<Complaint> findByStudentIdOrderByCreatedAtDesc(Long studentId);

    List<Complaint> findByAssignedStaff(User staff);

    List<Complaint> findByAssignedStaffIdOrderByCreatedAtDesc(Long staffId);

    List<Complaint> findByStatus(ComplaintStatus status);

    List<Complaint> findByCategoryId(Long categoryId);

    List<Complaint> findAllByOrderByCreatedAtDesc();


}