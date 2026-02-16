import { NgModule } from '@angular/core';
import { ChatPageComponent } from './components/chat-page/chat-page.component';

/**
 * Chat feature module. Import in AppModule or use ChatPageComponent as standalone in routes.
 */
@NgModule({
  imports: [ChatPageComponent],
  exports: [ChatPageComponent],
})
export class ChatModule {}
