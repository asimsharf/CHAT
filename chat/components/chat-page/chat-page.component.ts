import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ChatStoreService } from '../../services/chat-store.service';
import { FlowEngineService } from '../../services/flow-engine.service';
import { CHAT_FLOW_SPEC } from '../../data/chat-flow.const';
import { ChatHeaderComponent } from '../chat-header/chat-header.component';
import { ChatRendererComponent } from '../chat-renderer/chat-renderer.component';
import { ComposerComponent } from '../composer/composer.component';
import { ChatEvent } from '../../models/chat.models';

@Component({
  selector: 'app-chat-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe, ChatHeaderComponent, ChatRendererComponent, ComposerComponent],
  template: `
    <main class="chat-frame">
      <app-chat-header />
      @if (state$ | async; as state) {
        <app-chat-renderer
          [messages]="state.messages"
          (choice)="onChoice($event)"
          (action)="onAction($event)"
          (cta)="onCta($event)"
          (remove)="onRemove()"
        />
        <app-composer
          [expects]="state.expects"
          (sendText)="onSendText($event)"
          (skip)="onSkip()"
          (upload)="onUpload()"
        />
      }
    </main>
  `,
})
export class ChatPageComponent implements OnInit {
  state$ = this.store.stateSnapshot$;

  constructor(
    private store: ChatStoreService,
    private engine: FlowEngineService
  ) {}

  ngOnInit(): void {
    this.engine.loadFlow(CHAT_FLOW_SPEC);
    this.engine.startFlow();
  }

  onChoice(choiceId: string): void {
    this.engine.dispatch({ type: 'USER_CHOICE', payload: { choiceId } });
  }

  onAction(actionId: string): void {
    this.engine.dispatch({ type: 'USER_ACTION', payload: { actionId } });
  }

  onCta(ctaId: string): void {
    this.engine.dispatch({ type: 'USER_CHOICE', payload: { choiceId: ctaId } });
  }

  onRemove(): void {
    // Optional: remove last upload from state or no-op
  }

  onSendText(text: string): void {
    this.engine.dispatch({ type: 'USER_TEXT', payload: { text } });
  }

  onSkip(): void {
    this.engine.dispatch({ type: 'USER_ACTION', payload: { actionId: 'skip' } });
  }

  onUpload(): void {
    this.engine.dispatch({ type: 'USER_UPLOAD', payload: {} });
  }
}
