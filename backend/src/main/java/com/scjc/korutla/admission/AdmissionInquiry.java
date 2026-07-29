package com.scjc.korutla.admission;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name="admission_inquiries",indexes=@Index(name="idx_admission_status",columnList="status,created_at"))
public class AdmissionInquiry {
  public enum Status{NEW,CONTACTED,VISIT_SCHEDULED,APPLIED,ENROLLED,CLOSED}
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(name="student_name",nullable=false,length=120) private String studentName;
  @Column(nullable=false,length=20) private String mobile;
  @Column(length=190) private String email;
  @Column(nullable=false,length=10) private String program;
  @Column(length=1000) private String message;
  @Enumerated(EnumType.STRING) @Column(nullable=false,length=30) private Status status=Status.NEW;
  @Column(name="created_at",nullable=false) private Instant createdAt=Instant.now();
  protected AdmissionInquiry(){}
  AdmissionInquiry(String studentName,String mobile,String email,String program,String message){this.studentName=studentName;this.mobile=mobile;this.email=email;this.program=program;this.message=message;}
  public Long getId(){return id;} public Status getStatus(){return status;} public Instant getCreatedAt(){return createdAt;}
}
