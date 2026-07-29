package com.scjc.korutla.admission;

import com.scjc.korutla.common.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/public/admissions")
public class AdmissionController {
  private final AdmissionService service; public AdmissionController(AdmissionService service){this.service=service;}
  @PostMapping("/enquiries") ApiResponse<View> submit(@Valid @RequestBody Request r){var saved=service.submit(r.studentName(),r.mobile(),r.email(),r.program(),r.message());return ApiResponse.created(new View(saved.getId(),saved.getStatus().name(),saved.getCreatedAt()),"Enquiry received");}
  public record Request(@NotBlank @Size(max=120)String studentName,@Pattern(regexp="^[6-9][0-9]{9}$",message="Enter a valid Indian mobile number")String mobile,@Email @Size(max=190)String email,@Pattern(regexp="MPC|BIPC|MEC|CEC")String program,@Size(max=1000)String message){}
  public record View(Long id,String status,java.time.Instant createdAt){}
}
