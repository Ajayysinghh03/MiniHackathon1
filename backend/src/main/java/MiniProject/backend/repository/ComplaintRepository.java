package MiniProject.backend.repository;

import MiniProject.backend.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Integer> {
    @Query
    List<Complaint> findByCategoryIgnoreCase(String category);

    @Query
    List<Complaint> findByBrandIgnoreCase(String brand);

    @Query
    List<Complaint> findByAvailable(boolean available);
}
