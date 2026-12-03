interface DigitColumn {
  cell: HTMLSpanElement;
  path?: string[];
  animation?: Animation;
}

function digitPath(first: number, last: number) {
  const forward = (last - first + 10) % 10;
  const backward = (first - last + 10) % 10;
  const direction = forward <= backward ? 1 : -1;
  return Array.from(
    { length: Math.min(forward, backward) + 1 },
    (_, step) => (first + direction * step + 10) % 10,
  );
}

export function visibleDigits(columns: readonly DigitColumn[]) {
  return columns.map(({ cell, path, animation }) => {
    if (!path || !animation) return cell.textContent ?? '';
    const progress = animation.effect?.getComputedTiming().progress ?? 0;
    const index = Math.max(0, Math.min(path.length - 1, Math.round(progress * (path.length - 1))));
    return path[index] ?? '';
  });
}

export function drawDigits(
  overlay: HTMLSpanElement,
  previous: string[],
  target: string[],
  digits: string[],
  timing: KeyframeAnimationOptions,
) {
  const length = Math.max(previous.length, target.length);
  const columns: DigitColumn[] = [];
  const animations: Animation[] = [];
  const fragment = overlay.ownerDocument.createDocumentFragment();

  for (let index = 0; index < length; index += 1) {
    const from = previous[index - length + previous.length] ?? '';
    const to = target[index - length + target.length] ?? '';
    const start = digits.indexOf(from);
    const end = digits.indexOf(to);
    const cell = overlay.ownerDocument.createElement('span');
    fragment.append(cell);
    const column: DigitColumn = { cell };
    columns.push(column);

    if (from === to || (from !== '' && start === -1) || (to !== '' && end === -1)) {
      cell.textContent = to;
      continue;
    }

    cell.className = 'chayns-animated-number__cell';
    const placeholder = overlay.ownerDocument.createElement('span');
    placeholder.className = 'chayns-animated-number__placeholder';
    placeholder.textContent = to || from;
    const strip = overlay.ownerDocument.createElement('span');
    strip.className = 'chayns-animated-number__strip';
    const startDigit = Math.max(0, start);
    const endDigit = Math.max(0, end);
    const steps = digitPath(startDigit, endDigit);
    const forward = (endDigit - startDigit + 10) % 10 <= 5;
    const path = steps.map((step) => digits[step] ?? '');
    const ordered = forward ? path : path.slice().reverse();
    for (const digit of ordered) {
      const row = overlay.ownerDocument.createElement('span');
      row.textContent = digit;
      strip.append(row);
    }
    cell.append(placeholder, strip);
    const offset = `translateY(${(-100 * (path.length - 1)) / path.length}%)`;
    const transforms = forward ? ['none', offset] : [offset, 'none'];
    const animation = strip.animate(
      transforms.map((transform) => ({ transform })),
      timing,
    );
    column.path = path;
    column.animation = animation;
    animations.push(animation);
    if (!from || !to) {
      const opacity = from ? [1, 0] : [0, 1];
      animations.push(
        cell.animate(
          opacity.map((value) => ({ opacity: value })),
          timing,
        ),
      );
    }
  }

  overlay.replaceChildren(fragment);
  return { columns, animations };
}
