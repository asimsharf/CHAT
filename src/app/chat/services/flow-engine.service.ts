import { Injectable } from '@angular/core';
import {
  ChatBlock,
  ChatEvent,
  FlowSpec,
  StepExpects,
  UserTextBlock,
} from '../models/chat.models';
import { ChatApiService } from './chat-api.service';
import { ChatStoreService } from './chat-store.service';

@Injectable({ providedIn: 'root' })
export class FlowEngineService {
  private flow: FlowSpec | null = null;
  private sessionId = `session-${Date.now()}`;

  constructor(
    private store: ChatStoreService,
    private api: ChatApiService
  ) {}

  loadFlow(spec: FlowSpec): void {
    this.flow = spec;
  }

  startFlow(): void {
    if (!this.flow) return;
    const step = this.flow.steps[this.flow.startStepId];
    if (!step) return;

    this.store.setStep(this.flow.startStepId, step.expects);
    this.appendBlocksAsBot(step.blocks);
  }

  dispatch(event: ChatEvent): void {
    if (!this.flow) return;
    const state = this.store.getState();
    const stepId = state.currentStepId;
    const step = stepId ? this.flow.steps[stepId] : null;

    switch (event.type) {
      case 'USER_TEXT': {
        const text = event.payload.text;
        const userBlock: UserTextBlock = { type: 'userText', text };
        this.store.appendUserBlock(userBlock);
        this.store.setContext({ [event.payload.key ?? 'text']: text });
        if (step?.transition === 'local' && step.next) {
          const nextStepId = step.next['__text'] ?? Object.values(step.next)[0];
          if (nextStepId) this.applyLocalStep(nextStepId);
          else this.store.setStep(null, { type: 'none' });
        } else if (step?.transition === 'api') {
          this.store.setPending(true);
          this.api.next(event, this.sessionId).subscribe((res) => {
            this.store.appendBotBlocks(res.blocks);
            this.store.setStep(res.nextStepId, res.expects);
            this.store.setPending(false);
          });
        } else {
          this.store.setStep(null, { type: 'none' });
        }
        return;
      }

      case 'USER_CHOICE': {
        if (state.expects.type !== 'choice' || !step) return;
        const choiceId = event.payload.choiceId;
        const messages = this.store.getState().messages;
        const lastMsg = messages[messages.length - 1];
        const lastBlock = lastMsg?.blocks?.[0];
        if (
          lastMsg?.role === 'user' &&
          lastBlock?.type === 'userText' &&
          (lastBlock as UserTextBlock).choiceId === choiceId
        ) {
          return;
        }
        const nextStepId = step.next?.[choiceId];
        if (step.transition === 'local' && step.next != null && nextStepId == null) return;
        const option = (step.blocks.find((b) => b.type === 'quickReplies') as { options: { id: string; label: string }[] } | undefined)
          ?.options?.find((o) => o.id === choiceId);
        const label = option?.label ?? choiceId;
        const userBlock: UserTextBlock = { type: 'userText', text: label, choiceId };
        this.store.appendUserBlock(userBlock);
        this.store.setContext({ lastChoice: choiceId });

        if (step.transition === 'local' && step.next) {
          if (nextStepId) this.applyLocalStep(nextStepId);
          else this.store.setStep(null, { type: 'none' });
        } else if (step.transition === 'api') {
          this.store.setPending(true);
          this.api.next(event, this.sessionId).subscribe((res) => {
            this.store.appendBotBlocks(res.blocks);
            this.store.setStep(res.nextStepId, res.expects);
            this.store.setPending(false);
          });
        } else {
          this.store.setStep(null, { type: 'none' });
        }
        return;
      }

      case 'USER_ACTION': {
        const actionId = event.payload.actionId;
        const nextStepId = step?.next?.[actionId];
        if (nextStepId) {
          this.applyLocalStep(nextStepId);
        } else if (step?.transition === 'api') {
          this.store.setPending(true);
          this.api.next(event, this.sessionId).subscribe((res) => {
            this.store.appendBotBlocks(res.blocks);
            this.store.setStep(res.nextStepId, res.expects);
            this.store.setPending(false);
          });
        } else {
          this.store.setStep(null, { type: 'none' });
        }
        return;
      }

      case 'USER_UPLOAD': {
        if (step?.transition === 'api') {
          this.store.setPending(true);
          this.api.next(event, this.sessionId).subscribe((res) => {
            const userBlocks = res.blocks.filter((b) => b.type === 'uploadCard');
            userBlocks.forEach((b) => this.store.appendUserBlock(b));
            const botBlocks = res.blocks.filter((b) => b.type !== 'uploadCard');
            if (botBlocks.length) this.store.appendBotBlocks(botBlocks);
            this.store.setStep(res.nextStepId, res.expects);
            this.store.setPending(false);
          });
        } else {
          this.store.setStep(null, { type: 'none' });
        }
        return;
      }
    }
  }

  private applyLocalStep(nextStepId: string): void {
    if (!this.flow) return;
    const step = this.flow.steps[nextStepId];
    if (!step) {
      this.store.setStep(null, { type: 'none' });
      return;
    }
    this.store.setStep(nextStepId, step.expects);
    this.appendBlocksAsBot(step.blocks);
  }

  private appendBlocksAsBot(blocks: ChatBlock[]): void {
    if (blocks.length) this.store.appendBotBlocks(blocks);
  }
}
