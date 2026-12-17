package MiniProject.backend.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class AssignComplaintRequest {

    @NotNull(message = "Staff id is required")
    private Long staffId;
}