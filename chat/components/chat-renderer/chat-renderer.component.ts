import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ChatMessage } from '../../models/chat.models';
import { BlockRendererComponent } from '../block-renderer/block-renderer.component';

@Component({
  selector: 'app-chat-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BlockRendererComponent],
  template: `
    <section class="chat-messages" aria-label="Conversation">
      @for (message of messages; track message.id) {
        <app-block-renderer
          [message]="message"
          (choice)="choice.emit($event)"
          (action)="action.emit($event)"
          (cta)="cta.emit($event)"
          (remove)="remove.emit()"
        />
      }
    </section>
  `,
})
export class ChatRendererComponent {
  @Input({ required: true }) messages!: ChatMessage[];
  @Output() choice = new EventEmitter<string>();
  @Output() action = new EventEmitter<string>();
  @Output() cta = new EventEmitter<string>();
  @Output() remove = new EventEmitter<void>();
}
