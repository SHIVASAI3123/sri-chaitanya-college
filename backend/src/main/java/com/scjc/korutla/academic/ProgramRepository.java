package com.scjc.korutla.academic;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ProgramRepository extends JpaRepository<Program,Long>{List<Program> findByActiveTrueOrderByCode();}
