package com.nlu.voterservice.service;


import com.nlu.voterservice.entity.Voter;
import com.nlu.voterservice.repository.VoterRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class VoterService {

  @Autowired
  private VoterRepository voterRepository;

  public Voter getProfile(String username) {
    return voterRepository.findByUsername(username)
        .orElseThrow(() -> new RuntimeException("User not found"));
  }
}