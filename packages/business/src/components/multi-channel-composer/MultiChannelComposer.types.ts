import type { ComposerFrameProps, FileUploadItem, IconName, SearchBoxItem } from '@chayns-ui/core';
import type { ReactNode } from 'react';

export enum DeliveryStates {
  Pending = 'pending',
  Delivered = 'delivered',
  Failed = 'failed',
}
export const DELIVERY_STATES = ['pending', 'delivered', 'failed'] as const;
export type DeliveryState = (typeof DELIVERY_STATES)[number];

export interface MessageRecipient {
  name: string;
  label: string;
  image?: string;
  channelId: string;
  channelLabel: string;
  email: boolean;
  personId?: string;
  channelIcon?: IconName;
  channelColor?: string;
}

export interface MultiChannelDraft {
  id: string;
  revision: string;
  recipients: SearchBoxItem<MessageRecipient>[];
  cc?: SearchBoxItem<MessageRecipient>[];
  bcc?: SearchBoxItem<MessageRecipient>[];
  subject: string;
  body: string;
}

export interface ChannelDelivery {
  id: string;
  state: DeliveryState;
  channelLabel: string;
  status: string;
}
export interface DeliveryRequest {
  draftId: string;
  revision: string;
  channelIds: readonly string[];
}

export interface MultiChannelComposerAdapter {
  draft: MultiChannelDraft;
  query: string;
  suggestions: SearchBoxItem<MessageRecipient>[];
  addressing?: {
    cc: RecipientLookup;
    bcc: RecipientLookup;
  };
  replyChannelId?: string;
  saveStatus?: string;
  conflict?: string;
  sending?: boolean;
  canSend?: boolean;
  deliveries?: readonly ChannelDelivery[];
  proposal?: { id: string; origin: string; status: string; body: string };
  attachments?: readonly FileUploadItem[];
  changeQuery: (value: string) => void;
  changeDraft: (draft: MultiChannelDraft) => void;
  send?: (request: DeliveryRequest) => void;
  retry?: (request: DeliveryRequest) => void;
  discard?: () => void;
  addAttachment?: () => void;
  requestProposal?: () => void;
  decideProposal?: (id: string, accepted: boolean) => void;
}

export interface RecipientLookup {
  query: string;
  suggestions: SearchBoxItem<MessageRecipient>[];
  changeQuery: (value: string) => void;
}

export interface MultiChannelComposerLabels {
  heading: string;
  recipients: string;
  remove: (name: string) => string;
  subject: string;
  body: string;
  send: string;
  retry: string;
  discard: string;
  addAttachment: string;
  requestProposal: string;
  acceptProposal: string;
  rejectProposal: string;
  addressing?: {
    to: string;
    toPlaceholder: string;
    cc: string;
    ccPlaceholder: string;
    bcc: string;
    bccPlaceholder: string;
    subjectPlaceholder: string;
  };
}
export interface MultiChannelComposerProps extends Omit<
  ComposerFrameProps,
  | 'children'
  | 'heading'
  | 'status'
  | 'actions'
  | 'footerLeading'
  | 'fields'
  | 'beforeContent'
  | 'edgeContent'
> {
  adapter: MultiChannelComposerAdapter;
  labels: MultiChannelComposerLabels;
  children?: ReactNode;
}
