package com.scjc.korutla.publicapi;

import com.scjc.korutla.academic.ProgramRepository;
import com.scjc.korutla.common.ApiResponse;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/public")
public class PublicController {
  private final ProgramRepository programs; public PublicController(ProgramRepository programs){this.programs=programs;}
  @GetMapping("/programs") ApiResponse<?> programs(){return ApiResponse.ok(programs.findByActiveTrueOrderByCode().stream().map(p->new ProgramView(p.getId(),p.getCode(),p.getName(),p.getSubtitle(),p.getCoachingFocus(),p.getDescription())).toList());}
  @GetMapping("/content/home") ApiResponse<?> home(){return ApiResponse.ok(new HomeContent("Sri Chaitanya Junior College","Building bright futures since 2019","Admissions open for 2026–27"));}
  public record ProgramView(Long id,String code,String name,String subtitle,String coachingFocus,String description){}
  public record HomeContent(String institution,String headline,String admissionMessage){}
}
