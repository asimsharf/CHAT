import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  signal,
} from '@angular/core';
import { StepExpects } from '../../models/chat.models';
import { CHAT_ASSETS_PATH } from '../../constants/assets';

@Component({
  selector: 'app-composer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer
      class="composer"
      [class.composer--upload]="isUploadMode"
      aria-label="Message composer"
    >
      @if (!isUploadMode) {
        <button
          type="button"
          class="composer__send"
          aria-label="Send"
          (click)="onSend()"
        >
          <img [src]="assetsPath + 'send.svg'" alt="" aria-hidden="true" />
        </button>
      }
      <input
        type="text"
        class="composer__input"
        [class.composer__input--wide]="isUploadMode"
        [value]="inputValue()"
        (input)="onInput($event)"
        (keydown.enter)="onEnter($event)"
        [placeholder]="isUploadMode ? 'upload the documents' : 'Enter ↵'"
        [disabled]="expects?.type === 'choice'"
        aria-label="Type your message"
        autocomplete="off"
      />
      @if (isUploadMode) {
        <button type="button" class="composer__skip" (click)="onSkip()">
          Skip
        </button>
        <button
          type="button"
          class="composer__send"
          aria-label="Upload"
          (click)="onUpload()"
        >
          <img [src]="assetsPath + 'send.svg'" alt="" aria-hidden="true" />
        </button>
      } @else if (expects?.type === 'text') {
        <div class="composer__hint">Sample &#64;sample.com</div>
      }
    </footer>
  `,
})
export class ComposerComponent {
  @Input() expects: StepExpects | null = null;
  @Input() hint?: string;
  @Output() sendText = new EventEmitter<string>();
  @Output() skip = new EventEmitter<void>();
  @Output() upload = new EventEmitter<void>();

  readonly inputValue = signal('');
  readonly assetsPath = CHAT_ASSETS_PATH;

  get isUploadMode(): boolean {
    return this.expects?.type === 'upload';
  }

  onInput(event: Event): void {
    const el = event.target as HTMLInputElement;
    this.inputValue.set(el.value);
  }

  onEnter(event: Event): void {
    (event as KeyboardEvent).preventDefault();
    const v = this.inputValue().trim();
    if (v) {
      this.sendText.emit(v);
      this.inputValue.set('');
    }
  }

  onSend(): void {
    const v = this.inputValue().trim();
    if (v) {
      this.sendText.emit(v);
      this.inputValue.set('');
    }
  }

  onSkip(): void {
    this.skip.emit();
  }

  onUpload(): void {
    this.upload.emit();
  }
}
