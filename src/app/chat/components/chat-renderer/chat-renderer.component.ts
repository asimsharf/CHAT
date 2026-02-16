import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  AfterViewChecked,
} from '@angular/core';
import { ChatMessage, UserTextBlock } from '../../models/chat.models';
import { BlockRendererComponent } from '../block-renderer/block-renderer.component';

@Component({
  selector: 'app-chat-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BlockRendererComponent],
  template: `
    <section
      #messagesContainer
      class="chat-messages"
      aria-label="Conversation"
    >
      @for (message of messages; track message.id; let i = $index) {
        <app-block-renderer
          [message]="message"
          [selectedChoiceIds]="getSelectedChoiceIds(i)"
          (choice)="choice.emit($event)"
          (action)="action.emit($event)"
          (cta)="cta.emit($event)"
          (remove)="remove.emit()"
        />
      }
    </section>
  `,
})
export class ChatRendererComponent implements AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer?: ElementRef<HTMLElement>;
  @Input({ required: true }) messages!: ChatMessage[];
  @Output() choice = new EventEmitter<string>();
  @Output() action = new EventEmitter<string>();
  @Output() cta = new EventEmitter<string>();
  @Output() remove = new EventEmitter<void>();

  private lastMessageCount = 0;

  getSelectedChoiceIds(botMessageIndex: number): Set<string> {
    const list = this.messages ?? [];
    const next = list[botMessageIndex + 1];
    if (!next || next.role !== 'user' || next.blocks.length === 0) return new Set();
    const block = next.blocks[0];
    if (block.type !== 'userText') return new Set();
    const choiceId = (block as UserTextBlock).choiceId;
    return choiceId ? new Set([choiceId]) : new Set();
  }

  ngAfterViewChecked(): void {
    if (!this.messages?.length || !this.messagesContainer?.nativeElement) return;
    if (this.messages.length !== this.lastMessageCount) {
      this.lastMessageCount = this.messages.length;
      this.scrollToBottom();
    }
  }

  private scrollToBottom(): void {
    const el = this.messagesContainer?.nativeElement;
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight - el.clientHeight;
    });
  }
}
