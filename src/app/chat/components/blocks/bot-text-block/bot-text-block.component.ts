import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BotTextBlock as BotTextBlockModel } from '../../../models/chat.models';

@Component({
  selector: 'app-bot-text-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (block.title) {
      <p class="bubble-title">{{ block.title }}</p>
    }
    <p class="bubble-text">{{ block.text }}</p>
  `,
})
export class BotTextBlockComponent {
  @Input({ required: true }) block!: BotTextBlockModel;
}
