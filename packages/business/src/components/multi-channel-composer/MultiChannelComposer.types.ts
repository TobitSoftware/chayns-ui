import type { ComposerFrameProps, FileUploadItem, SearchBoxItem } from '@chayns-ui/core';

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
}

export interface MultiChannelDraft {
  id: string;
  revision: string;
  recipients: SearchBoxItem<MessageRecipient>[];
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
}
export interface MultiChannelComposerProps extends Omit<
  ComposerFrameProps,
  'children' | 'heading' | 'status' | 'actions' | 'footerLeading'
> {
  adapter: MultiChannelComposerAdapter;
  labels: MultiChannelComposerLabels;
}
