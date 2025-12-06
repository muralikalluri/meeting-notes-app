import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transcript-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './transcript-input.html',
  styleUrl: './transcript-input.css',
})
export class TranscriptInput {
  @Input() disabled = false;
  @Output() extract = new EventEmitter<string>();

  text = 'Paste meeting transcript here... e.g., "Bob to finish the report by Friday"';

  onExtract() {
    if (this.text.trim()) {
      this.extract.emit(this.text);
    }
  }
}
