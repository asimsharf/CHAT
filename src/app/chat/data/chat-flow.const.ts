import { FlowSpec } from '../models/chat.models';

/**
 * Flow spec – content and steps from screenshots (unified flow).
 * Paths: welcome → contact_details → [which_to_change → change_email → invalid_email] or category
 *        → category branches:
 *          - Transaction: transaction_number → transaction_inquiry_type → tell_more → upload_prompt
 *          - Data subject rights: data_subject_type → [data_subject_ward] → data_subject_reason → go_to_certificates / go_to_profile
 *          - Pension etc: inquiry_type_1 → inquiry_type_2 → [saned_apply | eligibility | tell_more] → upload_prompt
 *        → goodbye.
 */
export const CHAT_FLOW_SPEC: FlowSpec = {
  flowId: 'help-flow',
  startStepId: 'welcome',

  steps: {
    welcome: {
      blocks: [
        {
          type: 'botText',
          id: 'w1',
          text: 'Welcome, Mohammed, Would you like to view your contact details?',
        },
        {
          type: 'quickReplies',
          id: 'w2',
          options: [
            { id: 'yes', label: 'Yes, I would like that.' },
            { id: 'no', label: 'I don\'t want to right now.' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        yes: 'contact_details',
        no: 'goodbye',
      },
    },

    contact_details: {
      blocks: [
        {
          type: 'contactDetailsCard',
          id: 'c1',
          title: 'Current contact details',
          fields: [
            { label: 'ID number', value: '1034865603' },
            { label: 'Full name', value: 'Mahmoud Mahmoud Mahmoud Al-Ful' },
            { label: 'Mobile phone number', value: '+96605xxxxxx' },
            { label: 'Email address', value: 'Sample@sample.com' },
          ],
        },
        {
          type: 'quickReplies',
          id: 'c2',
          text: 'Are your details correct?',
          options: [
            { id: 'correct', label: 'Yes, they are correct and I wish to proceed.' },
            { id: 'change', label: 'No, I want to make changes.' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        correct: 'category',
        change: 'which_to_change',
      },
    },

    which_to_change: {
      blocks: [
        {
          type: 'botText',
          id: 'wc1',
          text: 'which one you want to change ?',
        },
        {
          type: 'quickReplies',
          id: 'wc2',
          options: [
            { id: 'email', label: 'Email address' },
            { id: 'mobile', label: 'Mobile phone number' },
            { id: 'both', label: 'Both' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        email: 'change_email',
        mobile: 'change_email',
        both: 'change_email',
      },
    },

    change_email: {
      blocks: [
        {
          type: 'botText',
          id: 'ce1',
          text: 'Please enter your new email address.',
        },
      ],
      expects: { type: 'text', key: 'email' },
      transition: 'local',
      next: {
        __text: 'invalid_email',
      },
    },

    invalid_email: {
      blocks: [
        {
          type: 'errorCard',
          id: 'err1',
          text: 'The emails you have entered is not correct please write a vaild email.',
          actionLabel: 'Try again',
          actionId: 'retry',
        },
      ],
      expects: { type: 'none' },
      transition: 'local',
      next: {
        retry: 'which_to_change',
      },
    },

    category: {
      blocks: [
        {
          type: 'botText',
          id: 'cat1',
          text: 'We are sorry to hear that. Can you specify the category of your inquiry?',
        },
        {
          type: 'quickReplies',
          id: 'cat2',
          stacked: true,
          options: [
            { id: 'tx', label: 'Transaction' },
            { id: 'pen', label: 'Pension and insurance benefits' },
            { id: 'occ', label: 'Occupational hazards and medical board' },
            { id: 'reg', label: 'Registration and subscriptions individual data' },
            { id: 'ind', label: 'Individual data' },
            { id: 'pro', label: 'Protection extension system' },
            { id: 'uni', label: 'Unified insurance law' },
            { id: 'vol', label: 'Voluntary savings programme' },
            { id: 'data', label: 'Data subject rights' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        tx: 'transaction_number',
        pen: 'inquiry_type_1',
        occ: 'inquiry_type_1',
        reg: 'inquiry_type_1',
        ind: 'inquiry_type_1',
        pro: 'inquiry_type_1',
        uni: 'inquiry_type_1',
        vol: 'inquiry_type_1',
        data: 'data_subject_type',
      },
    },

    // --- Transaction branch ---
    transaction_number: {
      blocks: [
        {
          type: 'botText',
          id: 'tn1',
          text: 'I will help you right away, but I need to know the transaction number of inquiry?',
        },
        {
          type: 'quickReplies',
          id: 'tn2',
          stacked: true,
          options: [
            { id: 't1', label: '324567228 - Wages Certificate' },
            { id: 't2', label: '345672828 - Contribution Certificate' },
            { id: 't3', label: '324572828 - Contribution Certificate' },
            { id: 't4', label: '329412828 - Wages Certificate' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        t1: 'transaction_inquiry_type',
        t2: 'transaction_inquiry_type',
        t3: 'transaction_inquiry_type',
        t4: 'transaction_inquiry_type',
      },
    },

    transaction_inquiry_type: {
      blocks: [
        {
          type: 'botText',
          id: 'tit1',
          text: 'I will help you right away, but I need to know the transaction number of inquiry?',
        },
        {
          type: 'quickReplies',
          id: 'tit2',
          stacked: true,
          options: [
            { id: 'final_result', label: 'Inquiry About The Final Result' },
            { id: 'calculation', label: 'Inquiry About Calculation Method' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        final_result: 'tell_more',
        calculation: 'tell_more',
      },
    },

    // --- Data subject rights branch ---
    data_subject_type: {
      blocks: [
        {
          type: 'botText',
          id: 'dst1',
          text: 'I will help you right away, but I need to know the type of inquiry?',
        },
        {
          type: 'quickReplies',
          id: 'dst2',
          options: [
            { id: 'self', label: 'Data Subject (Self)' },
            { id: 'guardian', label: 'Legal Guardian' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        self: 'data_subject_reason',
        guardian: 'data_subject_ward',
      },
    },

    data_subject_ward: {
      blocks: [
        {
          type: 'botText',
          id: 'dsw1',
          text: 'I will help you right away, but I need to know the type of inquiry?',
        },
        {
          type: 'quickReplies',
          id: 'dsw2',
          stacked: true,
          options: [
            { id: 'ward1', label: 'Ward Ali Hussien Mohamed', subtitle: 'Wife Age: 44' },
            { id: 'ward2', label: 'Mahmoud Hussien Mohamed Hussien', subtitle: 'Son Age: 22' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        ward1: 'data_subject_reason',
        ward2: 'data_subject_reason',
      },
    },

    data_subject_reason: {
      blocks: [
        {
          type: 'botText',
          id: 'dsr1',
          text: 'I will help you right away, but I need to know the reason of inquiry?',
        },
        {
          type: 'quickReplies',
          id: 'dsr2',
          stacked: true,
          options: [
            { id: 'access', label: 'Right to access and obtain personal data' },
            { id: 'correction', label: 'Right to request correction of personal data' },
            { id: 'destruction', label: 'Right to request destruction of personal data' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        access: 'go_to_certificates',
        correction: 'go_to_certificates',
        destruction: 'go_to_certificates',
      },
    },

    go_to_certificates: {
      blocks: [
        {
          type: 'botText',
          id: 'gtc1',
          text: 'You can view the details in the Certificates',
        },
        {
          type: 'quickReplies',
          id: 'gtc2',
          options: [
            { id: 'go_certificates', label: 'Go to Certificates' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        go_certificates: 'goodbye',
      },
    },

    go_to_profile: {
      blocks: [
        {
          type: 'botText',
          id: 'gtp1',
          text: 'You can view the details in the Profile',
        },
        {
          type: 'quickReplies',
          id: 'gtp2',
          options: [
            { id: 'go_profile', label: 'Go to Profile' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        go_profile: 'goodbye',
      },
    },

    inquiry_type_1: {
      blocks: [
        {
          type: 'botText',
          id: 'it1',
          text: 'I will assist you right away, but I need to know what type of inquiry it is.',
        },
        {
          type: 'quickReplies',
          id: 'it2',
          stacked: true,
          options: [
            { id: 'lumpsum', label: 'Lumpsum Benefits Payment' },
            { id: 'pensions', label: 'Pension Retirements' },
            { id: 'survivor', label: 'Pension for Heirs/Beneficiaries' },
            { id: 'saned', label: 'Unemployment Insurance Benefits-SANED' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        lumpsum: 'inquiry_type_2',
        pensions: 'inquiry_type_2',
        survivor: 'inquiry_type_2',
        saned: 'inquiry_type_2',
      },
    },

    inquiry_type_2: {
      blocks: [
        {
          type: 'botText',
          id: 'it2a',
          text: 'I will assist you right away, but I need to know what type of inquiry it is.',
        },
        {
          type: 'quickReplies',
          id: 'it2b',
          stacked: true,
          options: [
            { id: 'apply_saned', label: 'Apply for Saned' },
            { id: 'eligibility', label: 'Eligibility Criteria' },
            { id: 'proceed', label: 'Proceed with request' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        apply_saned: 'saned_apply',
        eligibility: 'eligibility',
        proceed: 'tell_more',
      },
    },

    saned_apply: {
      blocks: [
        {
          type: 'botText',
          id: 'sa1',
          text: 'Of course, you can apply for the SANED service; just add your bank account.',
        },
        {
          type: 'quickReplies',
          id: 'sa2',
          options: [
            { id: 'apply', label: 'Apply in SANED' },
          ],
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        apply: 'upload_prompt',
      },
    },

    tell_more: {
      blocks: [
        {
          type: 'botText',
          id: 'tm1',
          text: 'Please tell us more about your inquiry..',
        },
      ],
      expects: { type: 'text', key: 'inquiry_description' },
      transition: 'local',
      next: {
        __text: 'upload_prompt',
      },
    },

    upload_prompt: {
      blocks: [
        {
          type: 'botText',
          id: 'up1',
          text: 'To support your request, please attach all relevant files related to the request. [You can upload a max of 5 files only. Single uploaded file should not be more than 4 MB. Only (.pdf, .jpg, .jpeg, .png) files are allowed.]',
        },
      ],
      expects: { type: 'upload', key: 'documents' },
      transition: 'api',
      next: { skip: 'goodbye' },
    },

    eligibility: {
      blocks: [
        {
          type: 'eligibilityCard',
          id: 'el1',
          title: 'Eligibility criteria for unemployment (SANED)',
          subtitle: 'You meet all 11 qualifying criteria for SANED',
          subtitleSuccess: true,
          items: [
            { id: '1', label: 'The contributor must be under 60 years old.', ok: true },
            { id: '2', label: 'The contributor must have a qualifying reason for exclusion from SANED.', ok: true },
            { id: '3', label: 'The contributor must not have an active pension.', ok: true },
            { id: '4', label: 'The contributor must have eligible contribution months.', ok: true },
            { id: '5', label: 'The contributor must be able to work.', ok: true },
            { id: '6', label: 'The contributor must not own a business.', ok: true },
          ],
          ctaLabel: 'Apply for Saned',
          ctaId: 'apply_saned',
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        apply_saned: 'upload_prompt',
      },
    },

    eligibility_fail: {
      blocks: [
        {
          type: 'eligibilityCard',
          id: 'el2',
          title: 'Eligibility criteria for unemployment (SANED)',
          subtitle: 'You do not meet all 11 qualifying criteria for SANED',
          subtitleSuccess: false,
          items: [
            { id: '1', label: 'The contributor must be under 60 years old.', ok: false },
            { id: '2', label: 'The contributor must have a qualifying reason for exclusion from SANED.', ok: false },
            { id: '3', label: 'The contributor must not have an active pension.', ok: true },
            { id: '4', label: 'The contributor must have qualifying contribution months.', ok: true },
            { id: '5', label: 'The contributor must be able to work.', ok: true },
            { id: '6', label: 'The contributor must not own a business.', ok: true },
          ],
          ctaLabel: 'Apply for Saned',
          ctaId: 'apply_saned',
        },
      ],
      expects: { type: 'choice' },
      transition: 'local',
      next: {
        apply_saned: 'upload_prompt',
      },
    },

    upload_step: {
      blocks: [],
      expects: { type: 'upload', key: 'documents' },
      transition: 'api',
      next: { skip: 'goodbye' },
    },

    goodbye: {
      blocks: [
        { type: 'botText', id: 'g1', text: 'Thank you. You can return anytime to view your details or send an inquiry.' },
      ],
      expects: { type: 'none' },
      transition: 'local',
      next: {},
    },
  },
};

/**
 * Default expects when no step is active.
 */
export const DEFAULT_EXPECTS = { type: 'none' as const };
