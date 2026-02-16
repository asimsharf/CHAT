import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ErrorCardBlock as ErrorCardBlockModel } from '../../../models/chat.models';

@Component({
  selector: 'app-error-card-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="bubble-text">{{ block.text }}</p>
    <button type="button" class="action-button" (click)="onAction()">
      <span class="action-button__icon" aria-hidden="true"></span>
      {{ block.actionLabel }}
    </button>
  `,
})
export class ErrorCardBlockComponent {
  @Input({ required: true }) block!: ErrorCardBlockModel;
  @Output() action = new EventEmitter<string>();

  onAction(): void {
    this.action.emit(this.block.actionId);
  }
}
