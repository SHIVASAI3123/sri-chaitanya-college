package com.scjc.korutla.admission;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
@Service public class AdmissionService {
  private final AdmissionRepository repository; public AdmissionService(AdmissionRepository repository){this.repository=repository;}
  @Transactional public AdmissionInquiry submit(String name,String mobile,String email,String program,String message){return repository.save(new AdmissionInquiry(name,mobile,email,program,message));}
}
