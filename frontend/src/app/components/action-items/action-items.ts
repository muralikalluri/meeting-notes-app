import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActionItem } from '../../models/action-item';

@Component({
  selector: 'app-action-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './action-items.html',
  styleUrl: './action-items.css',
})
export class ActionItems {
  @Input() items: ActionItem[] = [];
}
