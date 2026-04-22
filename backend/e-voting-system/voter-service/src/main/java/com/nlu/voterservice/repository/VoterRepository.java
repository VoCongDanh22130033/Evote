package com.nlu.voterservice.repository;



import com.nlu.voterservice.entity.Voter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VoterRepository extends JpaRepository<Voter, Long> {
  Optional<Voter> findByUsername(String username);
}