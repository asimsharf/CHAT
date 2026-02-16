import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ApiNextResponse, ChatBlock, ChatEvent, StepExpects, UploadCardBlock } from '../models/chat.models';

/**
 * API service for server-driven transitions.
 * Dummy implementation: returns mock next step; later replace with HTTP.
 */
@Injectable({ providedIn: 'root' })
export class ChatApiService {
  /**
   * Call when step.transition === 'api'. Returns next blocks + expects.
   */
  next(event: ChatEvent, sessionId: string): Observable<ApiNextResponse> {
    // Dummy: after USER_UPLOAD, return a user upload card + next step
    if (event.type === 'USER_UPLOAD') {
      const uploadBlock: UploadCardBlock = {
        type: 'uploadCard',
        id: 'upload-1',
        fileName: 'Papers.pdf',
        fileSize: '200 KB',
        progress: 100,
      };
      const response: ApiNextResponse = {
        nextStepId: null,
        blocks: [uploadBlock],
        expects: { type: 'none' } as StepExpects,
      };
      return of(response).pipe(delay(300));
    }

    // Generic fallback
    const fallback: ApiNextResponse = {
      nextStepId: null,
      blocks: [] as ChatBlock[],
      expects: { type: 'none' } as StepExpects,
    };
    return of(fallback).pipe(delay(200));
  }
}
