import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ChatBlock, ChatMessage } from '../../models/chat.models';
import { CHAT_ASSETS_PATH } from '../../constants/assets';
import { BotTextBlockComponent } from '../blocks/bot-text-block/bot-text-block.component';
import { UserTextBlockComponent } from '../blocks/user-text-block/user-text-block.component';
import { QuickRepliesBlockComponent } from '../blocks/quick-replies-block/quick-replies-block.component';
import { ContactDetailsCardBlockComponent } from '../blocks/contact-details-card-block/contact-details-card-block.component';
import { ErrorCardBlockComponent } from '../blocks/error-card-block/error-card-block.component';
import { EligibilityCardBlockComponent } from '../blocks/eligibility-card-block/eligibility-card-block.component';
import { UploadCardBlockComponent } from '../blocks/upload-card-block/upload-card-block.component';

@Component({
  selector: 'app-block-renderer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BotTextBlockComponent,
    UserTextBlockComponent,
    QuickRepliesBlockComponent,
    ContactDetailsCardBlockComponent,
    ErrorCardBlockComponent,
    EligibilityCardBlockComponent,
    UploadCardBlockComponent,
  ],
  template: `
    @if (message.role === 'bot') {
      <article class="message-row message-row--bot">
        <div class="avatar avatar--bot" aria-hidden="true">
          <img [src]="assetsPath + 'bot-chat.svg'" alt="" aria-hidden="true" class="avatar-img" />
        </div>
        <div class="bubble bubble--bot" [class.bubble--card]="hasCardBlock(message.blocks)">
          @for (block of message.blocks; track blockType(block)) {
            @switch (block.type) {
              @case ('botText') {
                <app-bot-text-block [block]="block" />
              }
              @case ('quickReplies') {
                <app-quick-replies-block
                  [block]="block"
                  [selectedChoiceIds]="selectedChoiceIds"
                  (choice)="choice.emit($event)"
                />
              }
              @case ('contactDetailsCard') {
                <app-contact-details-card-block [block]="block" />
              }
              @case ('errorCard') {
                <app-error-card-block
                  [block]="block"
                  (action)="action.emit($event)"
                />
              }
              @case ('eligibilityCard') {
                <app-eligibility-card-block
                  [block]="block"
                  (cta)="cta.emit($event)"
                />
              }
              @default {}
            }
          }
        </div>
      </article>
    } @else {
      <article class="message-row message-row--user">
        <div
          class="bubble bubble--user"
          [class.bubble--upload]="hasUploadBlock(message.blocks)"
        >
          @for (block of message.blocks; track blockType(block)) {
            @switch (block.type) {
              @case ('userText') {
                <app-user-text-block [block]="block" />
              }
              @case ('uploadCard') {
                <app-upload-card-block
                  [block]="block"
                  (remove)="remove.emit()"
                />
              }
              @default {}
            }
          }
        </div>
        <div class="avatar avatar--user" aria-hidden="true">
          <img [src]="assetsPath + 'user-chat.svg'" alt="" aria-hidden="true" class="avatar-img" />
        </div>
      </article>
    }
  `,
})
export class BlockRendererComponent {
  @Input({ required: true }) message!: ChatMessage;
  @Input() selectedChoiceIds?: Set<string>;
  @Output() choice = new EventEmitter<string>();
  @Output() action = new EventEmitter<string>();
  @Output() cta = new EventEmitter<string>();
  @Output() remove = new EventEmitter<void>();
  readonly assetsPath = CHAT_ASSETS_PATH;

  hasCardBlock(blocks: ChatBlock[]): boolean {
    return blocks.some(
      (b) => b.type === 'errorCard' || b.type === 'eligibilityCard'
    );
  }

  hasUploadBlock(blocks: ChatBlock[]): boolean {
    return blocks.some((b) => b.type === 'uploadCard');
  }

  blockType(block: ChatBlock): string {
    return block.type + (('id' in block && block.id) ? block.id : '');
  }
}
