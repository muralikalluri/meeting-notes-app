package com.example.meetingnotes;

import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class MeetingController {

    private final ExtractionService extractionService;

    @PostMapping("/extract")
    public List<ActionItem> extractActionItems(@RequestBody MeetingTranscript transcript) {
        System.out.println("Received extraction request: " + transcript.getText());
        return extractionService.extract(transcript.getText());
    }
}
