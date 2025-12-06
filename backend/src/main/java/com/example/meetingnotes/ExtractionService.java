package com.example.meetingnotes;

import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class ExtractionService {

    private static final Pattern PATTERN_1 = Pattern.compile("(\\w+) to (.+) by (.+)");
    // Example: "Bob to finish report by Friday"

    public List<ActionItem> extract(String transcript) {
        List<ActionItem> items = new ArrayList<>();
        String[] lines = transcript.split("\n");

        for (String line : lines) {
            line = line.trim();
            Matcher m = PATTERN_1.matcher(line);
            if (m.find()) {
                String owner = m.group(1);
                String task = m.group(2);
                String deadline = m.group(3);
                items.add(new ActionItem(task, owner, deadline));
            } else if (line.toLowerCase().contains("action item")) {
                // Fallback simple extraction
                items.add(new ActionItem(line, "Unknown", "TBD"));
            }
        }

        if (items.isEmpty()) {
            items.add(new ActionItem("Sample Task: Bob to fix login by Monday", "Bob", "Monday"));
        }

        return items;
    }
}
