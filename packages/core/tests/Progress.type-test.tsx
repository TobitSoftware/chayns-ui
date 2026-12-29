import { Progress, ProgressVariants, type ProgressVariant } from '../src/index.js';

export const validProgress = <Progress label="Upload" value={64} />;

// @ts-expect-error Progress needs a visible label
export const missingLabel = <Progress value={64} />;
// @ts-expect-error Progress needs a value
export const missingValue = <Progress label="Upload" />;
export const invalidChildren = (
  // @ts-expect-error Progress cannot receive children
  <Progress label="Upload" value={64}>
    Loading
  </Progress>
);
// @ts-expect-error Progress owns its progressbar role
export const invalidRole = <Progress label="Upload" role="status" value={64} />;
// @ts-expect-error Progress owns its accessible name
export const invalidAriaLabel = <Progress aria-label="Upload" label="Upload" value={64} />;
// @ts-expect-error Progress cannot become an interactive focus target
export const invalidTabIndex = <Progress label="Upload" tabIndex={0} value={64} />;

export const consumption = (
  <Progress label="Quota" max={1000} value={0} valueText="0 / 1000" segments={[]} />
);
// @ts-expect-error Segmented progress requires the absolute maximum.
export const missingMaximum = <Progress label="Quota" value={0} valueText="0" segments={[]} />;
export const missingRest = (
  // @ts-expect-error The remaining label requires a localized reading of the remainder.
  <Progress
    label="Quota"
    max={1000}
    value={0}
    valueText="0 / 1000"
    segments={[]}
    remainingLabel="Free"
  />
);

const compact: ProgressVariant = ProgressVariants.Compact;
const props = { label: 'Quota', value: 130.5, valueText: '130.5 / 100', percentageText: '130.5%' };
export const compactProgress = <Progress {...props} variant={compact} />;
export const missingPercentage = (
  // @ts-expect-error The actual percentage text is required.
  <Progress variant="compact" label="Quota" value={0} valueText="0 / 100" />
);
export const missingAmount = (
  // @ts-expect-error The localized amount is required.
  <Progress variant="compact" label="Quota" value={0} percentageText="0%" />
);
// @ts-expect-error Simple progress generates its own percentage.
export const unexpectedPercentage = <Progress label="Quota" value={0} percentageText="0%" />;
// @ts-expect-error Compact progress uses percentages, not absolute segments.
export const compactSegments = <Progress {...props} variant="compact" max={200} segments={[]} />;
export const compactRest = (
  // @ts-expect-error Only segmented progress has a remainder.
  <Progress {...props} variant="compact" remainingLabel="Free" remainingValueText="0" />
);
// @ts-expect-error Segmented progress calculates its own percentage.
export const segmentedPercentage = <Progress {...props} max={200} segments={[]} />;
