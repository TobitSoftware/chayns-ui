const edges = ['top', 'right', 'bottom', 'left'] as const;

// A custom property's computed value can still contain CSS math. Let the browser
// resolve it on a length property without changing the surface or its children.
export function createSafeAreaProbe(surface: HTMLElement, trigger: HTMLElement) {
  const document = surface.ownerDocument;
  const view = document.defaultView!;
  const probe = document.createElement('span');
  probe.style.cssText =
    'position:fixed;top:0;left:0;visibility:hidden;pointer-events:none;width:0;height:0';
  probe.setAttribute('aria-hidden', 'true');
  document.body.append(probe);
  let previous = '';

  function measure(setStyle: (property: string, value: string) => void) {
    const anchorStyle = view.getComputedStyle(trigger);
    const surfaceStyle = view.getComputedStyle(surface);
    const padding = edges
      .map((edge) => {
        const name = '--chayns-safe-area-' + edge;
        return (
          anchorStyle.getPropertyValue(name).trim() ||
          surfaceStyle.getPropertyValue(name).trim() ||
          `env(safe-area-inset-${edge}, 0px)`
        );
      })
      .join(' ');
    if (padding !== previous) {
      probe.style.padding = padding;
      previous = padding;
    }
    // Publish only resolved pixels. The submenu observes its parent surface,
    // including inset changes that leave the parent's size and position intact.
    const computed = view.getComputedStyle(probe);
    for (const edge of edges) {
      setStyle('--chayns-overlay-inset-' + edge, computed.getPropertyValue('padding-' + edge));
    }
    return overlayViewport(view, surface.style);
  }

  return { probe, measure };
}

export function overlayViewport(view: Window, style: CSSStyleDeclaration) {
  const inset = (edge: string) =>
    parseFloat(style.getPropertyValue('--chayns-overlay-inset-' + edge)) || 0;
  const left = inset('left');
  const top = inset('top');
  const right = Math.max(left, view.innerWidth - inset('right'));
  const bottom = Math.max(top, view.innerHeight - inset('bottom'));
  return { left, top, right, bottom, width: right - left, height: bottom - top };
}
