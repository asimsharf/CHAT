import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { UserTextBlock as UserTextBlockModel } from '../../../models/chat.models';

@Component({
  selector: 'app-user-text-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <p class="bubble-text">{{ block.text }}</p> `,
})
export class UserTextBlockComponent {
  @Input({ required: true }) block!: UserTextBlockModel;
}
