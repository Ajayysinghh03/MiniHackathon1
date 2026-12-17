package MiniProject.backend.repository;

import MiniProject.backend.entity.Complaint;
import MiniProject.backend.enums.ComplaintStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    long countByStatus(ComplaintStatus status);
    List<Complaint> findByStudent_EmailOrderByCreatedAtDesc(String email);
    List<Complaint> findByAssignedStaff_EmailOrderByCreatedAtDesc(String email);
}