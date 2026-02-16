import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-chat-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="chat-header">
      <h1 class="chat-title">{{ title }}</h1>
      <div class="chat-greeting">
        <p class="greeting-text">{{ greeting }}</p>
        <p class="greeting-subtext">{{ subtext }}</p>
      </div>
    </header>
  `,
})
export class ChatHeaderComponent {
  @Input() title = 'Need help?';
  @Input() greeting = 'Hello Mohammed!';
  @Input() subtext = 'Send your inquiry';
}
