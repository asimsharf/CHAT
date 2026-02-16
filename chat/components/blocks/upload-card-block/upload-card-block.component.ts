import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { UploadCardBlock as UploadCardBlockModel } from '../../../models/chat.models';
import { CHAT_ASSETS_PATH } from '../../../constants/assets';

@Component({
  selector: 'app-upload-card-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="upload-card">
      <div class="upload-top">
        <img [src]="assetsPath + 'file.svg'" class="upload-fileicon" alt="" aria-hidden="true" />
        <div class="upload-meta">
          <div class="upload-name">{{ block.fileName }}</div>
          <div class="upload-size">{{ block.fileSize }}</div>
        </div>
        <button type="button" class="upload-remove" aria-label="Remove" (click)="onRemove()">
          <img [src]="assetsPath + 'remove.svg'" alt="" aria-hidden="true" />
        </button>
      </div>
      <div class="upload-bottom">
        <div class="upload-bar">
          <div class="upload-bar__fill" [style.width.%]="block.progress"></div>
        </div>
        <div class="upload-percent">{{ block.progress }}%</div>
      </div>
    </div>
  `,
})
export class UploadCardBlockComponent {
  @Input({ required: true }) block!: UploadCardBlockModel;
  @Output() remove = new EventEmitter<void>();
  readonly assetsPath = CHAT_ASSETS_PATH;

  onRemove(): void {
    this.remove.emit();
  }
}
