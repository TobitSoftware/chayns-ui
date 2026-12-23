export { default as SideKickInput } from './components/sidekick-input/SideKickInput.js';
export { default as TeamTalkInput } from './components/team-talk-input/TeamTalkInput.js';
export type {
  TeamTalkInputLabels,
  TeamTalkInputProps,
  TeamTalkMember,
  TeamTalkPerson,
  TeamTalkSendPayload,
} from './components/team-talk-input/TeamTalkInput.types.js';
export {
  default as MarkdownEditor,
  markdownEditorDefaultItems,
} from './components/markdown-editor/MarkdownEditor.js';
export type {
  MarkdownEditorProps,
  MarkdownEditorRef,
  MarkdownEditorShortcut,
  MarkdownEditorToolbarItem,
  MarkdownEditorToolbarButtonItem,
  MarkdownEditorLinkLabels,
} from './components/markdown-editor/MarkdownEditor.types.js';
export {
  default as HtmlEmailEditor,
  htmlEmailEditorDefaultFontFamilies,
  htmlEmailEditorDefaultFontSizes,
  htmlEmailEditorDefaultFontSizesPx,
  htmlEmailEditorDefaultLabels,
} from './components/html-email-editor/HtmlEmailEditor.js';
export { FontSizeUnits } from './components/html-email-editor/HtmlEmailEditor.types.js';
export type {
  FontSizeUnit,
  HtmlEmailEditorImage,
  HtmlEmailEditorLabels,
  HtmlEmailEditorProps,
  HtmlEmailEditorRef,
} from './components/html-email-editor/HtmlEmailEditor.types.js';
export { SideKickSelectionKinds } from './components/sidekick-input/SideKickInput.types.js';
export type {
  SideKickSelection,
  SideKickIdentity,
  SideKickDraft,
  SideKickAgentSelector,
  SideKickInputProps,
} from './components/sidekick-input/SideKickInput.types.js';

export { default as AiApproval } from './components/ai-approval/AiApproval.js';
export type {
  AiApprovalProps,
  AiApprovalRecord,
  AiApprovalRequest,
  AiApprovalAdapter,
} from './components/ai-approval/AiApproval.js';
export { default as PriorityInbox } from './components/priority-inbox/PriorityInbox.js';
export type {
  PriorityInboxProps,
  PriorityInboxAdapter,
  PriorityInboxLabels,
  PriorityMessage,
  PriorityPage,
} from './components/priority-inbox/PriorityInbox.js';
export { default as TaskBoard } from './components/task-board/TaskBoard.js';
export type {
  TaskBoardProps,
  TaskBoardAdapter,
  BoardTask,
  TaskProposal,
  TaskFollowUp,
} from './components/task-board/TaskBoard.js';
export { default as TeamTalkThread } from './components/team-talk-thread/TeamTalkThread.js';
export type {
  TeamTalkThreadProps,
  TeamTalkThreadAdapter,
  ThreadEntry,
  ThreadReaction,
  ThreadReactionRequest,
} from './components/team-talk-thread/TeamTalkThread.js';
export { default as MultiChannelComposer } from './components/multi-channel-composer/MultiChannelComposer.js';
export {
  DeliveryStates,
  DELIVERY_STATES,
} from './components/multi-channel-composer/MultiChannelComposer.types.js';
export type {
  MultiChannelComposerAdapter,
  MultiChannelComposerProps,
  MultiChannelComposerLabels,
  MessageRecipient,
  MultiChannelDraft,
  ChannelDelivery,
  DeliveryRequest,
  DeliveryState,
  RecipientLookup,
} from './components/multi-channel-composer/MultiChannelComposer.types.js';
export { default as ContactDossier } from './components/contact-dossier/ContactDossier.js';
export type {
  ContactDossierAdapter,
  ContactDossierProps,
  ContactField,
} from './components/contact-dossier/ContactDossier.js';
export { default as SchedulePlanner } from './components/schedule-planner/SchedulePlanner.js';
export type {
  SchedulePlannerAdapter,
  SchedulePlannerProps,
  CalendarProposal,
  AvailabilitySlot,
  ScheduledEvent,
} from './components/schedule-planner/SchedulePlanner.js';
export { default as KnowledgeNotes } from './components/knowledge-notes/KnowledgeNotes.js';
export type {
  KnowledgeNotesProps,
  KnowledgeNotesAdapter,
  LinkedNote,
  KnowledgeDocument,
} from './components/knowledge-notes/KnowledgeNotes.js';
export { default as EntityPicker } from './components/entity-picker/EntityPicker.js';
export { ENTITY_KINDS, EntityKinds } from './components/entity-picker/EntityPicker.types.js';
export type {
  EntityKind,
  EntityIdentity,
  EntityAssignment,
  EntityPickerEntry,
  EntityPickerLabels,
  EntitySearch,
  EntityPickerProps,
} from './components/entity-picker/EntityPicker.types.js';
