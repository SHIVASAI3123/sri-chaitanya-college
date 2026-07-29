package com.scjc.korutla.academic;

import jakarta.persistence.*;

@Entity @Table(name="programs")
public class Program {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false,unique=true,length=10) private String code;
  @Column(nullable=false,length=100) private String name;
  @Column(nullable=false,length=180) private String subtitle;
  @Column(name="coaching_focus",nullable=false,length=180) private String coachingFocus;
  @Column(nullable=false,length=1000) private String description;
  @Column(nullable=false) private boolean active=true;
  protected Program(){}
  public Long getId(){return id;} public String getCode(){return code;} public String getName(){return name;} public String getSubtitle(){return subtitle;} public String getCoachingFocus(){return coachingFocus;} public String getDescription(){return description;}
}
