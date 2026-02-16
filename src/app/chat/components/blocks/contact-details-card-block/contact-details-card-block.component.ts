import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ContactDetailsCardBlock as ContactDetailsCardBlockModel } from '../../../models/chat.models';

@Component({
  selector: 'app-contact-details-card-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="bubble-title">{{ block.title }}</p>
    <div class="contact-card">
      @for (field of block.fields; track field.label) {
        <div class="contact-field">
          <span class="contact-label">{{ field.label }}</span>
          <span class="contact-value">{{ field.value }}</span>
        </div>
      }
    </div>
  `,
})
export class ContactDetailsCardBlockComponent {
  @Input({ required: true }) block!: ContactDetailsCardBlockModel;
}
