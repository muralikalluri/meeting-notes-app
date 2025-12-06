package com.example.meetingnotes;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionItem {
    private String description;
    private String owner;
    private String deadline;
}
