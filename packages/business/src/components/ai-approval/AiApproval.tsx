import { forwardRef, useRef, useState } from 'react';
import { ApprovalCard, Button } from '@chayns-ui/core';
import type { ApprovalCardProps, ApprovalState } from '@chayns-ui/core';

export interface AiApprovalRequest {
  objectId: string;
  proposalId: string;
  operationKey: string;
}

export interface AiApprovalRecord extends AiApprovalRequest {
  state: ApprovalState;
  title: string;
  origin: string;
  details: string;
  status: string;
  log?: { href: string; label: string };
}

export interface AiApprovalAdapter {
  record: AiApprovalRecord;
  approve?: (request: AiApprovalRequest) => Promise<void>;
  reject?: (request: AiApprovalRequest) => Promise<void>;
  retry?: (request: AiApprovalRequest) => Promise<void>;
}

export interface AiApprovalProps extends Omit<
  ApprovalCardProps,
  'children' | 'action' | 'status' | 'title' | 'state' | 'origin'
> {
  adapter: AiApprovalAdapter;
  labels: { approve: string; reject: string; retry: string; pending: string; failure: string };
}

type ApprovalMutation = NonNullable<AiApprovalAdapter['approve']>;

const AiApproval = forwardRef<HTMLDivElement, AiApprovalProps>(function AiApproval(
  { adapter, labels, ...cardProps },
  ref,
) {
  const { record, approve, reject, retry } = adapter;
  const [submitted, setSubmitted] = useState<{ key: string; phase: 'pending' | 'failed' }>();
  const pending = useRef(new Set<string>());
  const key = record.operationKey;
  const active = submitted?.key === key ? submitted.phase : undefined;
  const state = active === 'pending' ? 'running' : active === 'failed' ? 'error' : record.state;
  const status =
    active === 'pending' ? labels.pending : active === 'failed' ? labels.failure : record.status;

  async function submit(action: ApprovalMutation) {
    if (pending.current.has(key)) return;
    pending.current.add(key);
    setSubmitted({ key, phase: 'pending' });
    try {
      await action({ objectId: record.objectId, proposalId: record.proposalId, operationKey: key });
      setSubmitted((old) => (old?.key === key ? undefined : old));
    } catch {
      setSubmitted((old) => (old?.key === key ? { key, phase: 'failed' } : old));
    } finally {
      pending.current.delete(key);
    }
  }

  const primary = state === 'error' ? retry : approve;
  const actionable = state === 'proposed' || state === 'error';
  return (
    <ApprovalCard
      {...cardProps}
      ref={ref}
      title={record.title}
      origin={record.origin}
      status={status}
      state={state}
      action={
        <>
          {actionable && primary ? (
            <Button
              variant="primary"
              icon={state === 'error' ? 'fa-rotate-right' : 'fa-check'}
              onClick={() => void submit(primary)}
            >
              {state === 'error' ? labels.retry : labels.approve}
            </Button>
          ) : null}
          {state === 'proposed' && reject ? (
            <Button variant="ghost" onClick={() => void submit(reject)}>
              {labels.reject}
            </Button>
          ) : null}
          {record.log ? <a href={record.log.href}>{record.log.label}</a> : null}
        </>
      }
    >
      {record.details}
    </ApprovalCard>
  );
});
AiApproval.displayName = 'AiApproval';

export default AiApproval;
