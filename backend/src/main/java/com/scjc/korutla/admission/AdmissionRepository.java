package com.scjc.korutla.admission;
import org.springframework.data.jpa.repository.JpaRepository;
public interface AdmissionRepository extends JpaRepository<AdmissionInquiry,Long>{}
