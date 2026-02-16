import { Component } from '@angular/core';
import { ChatPageComponent } from './chat/components/chat-page/chat-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChatPageComponent],
  template: '<app-chat-page />',
})
export class AppComponent {}
