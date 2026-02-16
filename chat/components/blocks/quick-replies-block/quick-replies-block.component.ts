import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { QuickRepliesBlock as QuickRepliesBlockModel } from '../../../models/chat.models';

@Component({
  selector: 'app-quick-replies-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (block.text) {
      <p class="bubble-text">{{ block.text }}</p>
    }
    <div class="quick-replies" [class.quick-replies--stacked]="block.stacked">
      @for (opt of block.options; track opt.id) {
        <button type="button" class="quick-reply" (click)="onChoice(opt.id)">
          <span class="quick-reply__label">{{ opt.label }}</span>
          @if (opt.subtitle) {
            <span class="quick-reply__subtitle">{{ opt.subtitle }}</span>
          }
        </button>
      }
    </div>
  `,
})
export class QuickRepliesBlockComponent {
  @Input({ required: true }) block!: QuickRepliesBlockModel;
  @Output() choice = new EventEmitter<string>();

  onChoice(choiceId: string): void {
    this.choice.emit(choiceId);
  }
}
