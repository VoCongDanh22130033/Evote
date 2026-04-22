package com.nlu.voterservice.controller;


import com.nlu.voterservice.dto.VoterResponse;
import com.nlu.voterservice.entity.Voter;
import com.nlu.voterservice.service.VoterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/voter")
public class VoterController {

  @Autowired
  private VoterService voterService;

  @GetMapping("/profile")
  public VoterResponse getProfile(@RequestHeader("X-User") String username) {
    Voter voter = voterService.getProfile(username);

    return new VoterResponse(
        voter.getUsername(),
        voter.getEmail(),
        voter.getRole()
    );
  }
}