import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { EligibilityCardBlock as EligibilityCardBlockModel } from '../../../models/chat.models';

@Component({
  selector: 'app-eligibility-card-block',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p class="bubble-title">{{ block.title }}</p>
    <p
      class="bubble-subtitle"
      [class.bubble-subtitle--success]="block.subtitleSuccess"
      [class.bubble-subtitle--fail]="block.subtitleSuccess === false"
    >
      {{ block.subtitle }}
    </p>
    <div class="criteria-card">
      @for (item of block.items; track item.label) {
        <div class="criteria-item">
          <span
            class="criteria-icon"
            [class.criteria-icon--ok]="item.ok"
            [class.criteria-icon--fail]="!item.ok"
            aria-hidden="true"
          ></span>
          <span>{{ item.label }}</span>
        </div>
      }
      <button type="button" class="primary-cta" (click)="onCta()">
        {{ block.ctaLabel }}
      </button>
    </div>
  `,
})
export class EligibilityCardBlockComponent {
  @Input({ required: true }) block!: EligibilityCardBlockModel;
  @Output() cta = new EventEmitter<string>();

  onCta(): void {
    this.cta.emit(this.block.ctaId ?? 'apply_saned');
  }
}
