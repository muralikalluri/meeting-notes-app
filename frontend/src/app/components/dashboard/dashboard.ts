import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranscriptInput } from '../transcript-input/transcript-input';
import { ActionItems } from '../action-items/action-items';
import { Extraction } from '../../services/extraction';
import { ActionItem } from '../../models/action-item';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, TranscriptInput, ActionItems],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  items: ActionItem[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private extractionService: Extraction, private cdr: ChangeDetectorRef) { }

  onExtract(text: string) {
    this.isLoading = true;
    this.extractionService.extract(text).subscribe({
      next: (data) => {
        this.items = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error extracting items', err);
        this.errorMessage = 'Error: ' + (err.message || 'Unknown error');
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      complete: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
