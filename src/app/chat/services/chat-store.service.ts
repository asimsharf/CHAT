import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {
  ChatMessage,
  ChatState,
  StepExpects,
} from '../models/chat.models';

const INITIAL_STATE: ChatState = {
  messages: [],
  currentStepId: null,
  expects: { type: 'none' },
  context: {},
  pending: false,
};

@Injectable({ providedIn: 'root' })
export class ChatStoreService {
  private readonly state$ = new BehaviorSubject<ChatState>(INITIAL_STATE);

  getState(): ChatState {
    return this.state$.getValue();
  }

  get messages$() {
    return this.state$.asObservable();
  }

  get stateSnapshot$() {
    return this.state$.asObservable();
  }

  appendBotBlocks(blocks: ChatMessage['blocks'][number][]): void {
    const state = this.getState();
    const msg: ChatMessage = {
      id: `bot-${Date.now()}`,
      role: 'bot',
      blocks: [...blocks],
    };
    this.state$.next({
      ...state,
      messages: [...state.messages, msg],
    });
  }

  appendUserBlock(block: ChatMessage['blocks'][number]): void {
    const state = this.getState();
    const msg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      blocks: [block],
    };
    this.state$.next({
      ...state,
      messages: [...state.messages, msg],
    });
  }

  setStep(stepId: string | null, expects: StepExpects): void {
    const state = this.getState();
    this.state$.next({
      ...state,
      currentStepId: stepId,
      expects,
    });
  }

  setPending(pending: boolean): void {
    const state = this.getState();
    this.state$.next({ ...state, pending });
  }

  setContext(context: Record<string, unknown>): void {
    const state = this.getState();
    this.state$.next({
      ...state,
      context: { ...state.context, ...context },
    });
  }

  reset(): void {
    this.state$.next(INITIAL_STATE);
  }
}
