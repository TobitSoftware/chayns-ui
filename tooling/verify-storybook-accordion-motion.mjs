import assert from 'node:assert/strict';

export async function verifyAccordionMotion(context, origin, browserName) {
  const page = await context.newPage();
  try {
    await page.addInitScript(() => {
      globalThis.accordionResizeErrors = [];
      globalThis.addEventListener('error', (event) => {
        if (event.message.includes('ResizeObserver loop'))
          globalThis.accordionResizeErrors.push(event.message);
      });
    });

    // A wide grid track can scroll the entire accordion sideways when focus
    // enters a nested header. Check the actual frames at the largest density.
    await page.setViewportSize({ width: 320, height: 820 });
    await page.goto(
      `${origin}/iframe.html?id=core-accordion--inset-group-with-fields&viewMode=story&globals=density:l`,
    );
    await page.locator('html.theme-density-l #level-three-header').waitFor();
    await page.evaluate(() => globalThis.document.fonts.ready);
    await page.locator('#level-three-header').focus();
    const overflow = await page
      .locator('.chayns-accordion, .chayns-accordion__title, .chayns-accordion__content')
      .evaluateAll((nodes) =>
        nodes
          .filter(
            (node) =>
              node.clientWidth && (node.scrollLeft || node.scrollWidth > node.clientWidth + 1),
          )
          .map((node) => node.className),
      );
    assert.deepEqual(overflow, [], `${browserName}: nested accordion inline overflow`);
    const insetResizeErrors = await page.evaluate(
      () =>
        new Promise((resolve) => {
          // ResizeObserver reports errors after the frame callback, during layout.
          globalThis.requestAnimationFrame(() => {
            globalThis.requestAnimationFrame(() => resolve(globalThis.accordionResizeErrors));
          });
        }),
    );
    assert.deepEqual(
      insetResizeErrors,
      [],
      `${browserName}: Inset Group With Fields resize errors`,
    );

    await page.setViewportSize({ width: 360, height: 720 });
    for (const reducedMotion of ['no-preference', 'reduce']) {
      await page.emulateMedia({ reducedMotion });
      for (const scenario of ['late', 'opening', 'switch', 'nested', 'reverse']) {
        await page.goto(`${origin}/iframe.html?id=core-accordion--motion-frames&viewMode=story`);
        await page.locator('#motion-first-header').waitFor();
        const result = await page.evaluate(async (scenario) => {
          const element = (id) => globalThis.document.getElementById(`motion-${id}`);
          const first = element('first-panel');
          const second = element('second-panel');
          const nested = element('nested-panel');
          const header = element('first-header');
          const nextHeader = element('second-header');
          const chevron = header.querySelector('.chayns-accordion__chevron');
          const scroller = element('scroll');
          const [group, independentGroup] = scroller.querySelectorAll('.chayns-accordion-group');
          const title = independentGroup.previousElementSibling;
          const frame = () => new Promise(globalThis.requestAnimationFrame);
          const height = (node) => node.getBoundingClientRect().height;
          const active = (node) =>
            node.getAnimations().find((animation) => animation.playState === 'running');
          const duration = (animation) => animation?.effect.getComputedTiming().activeDuration ?? 0;
          const timeline = new Map();
          const sample = (time) => {
            const panel = active(first);
            const icon = active(chevron);
            if (panel && !timeline.has(panel))
              timeline.set(panel, [duration(panel), duration(icon)]);
            const titleBounds = title.getBoundingClientRect();
            return {
              time,
              progress: panel?.effect.getComputedTiming().progress,
              aboveTitle: titleBounds.top - group.getBoundingClientRect().bottom,
              belowTitle: independentGroup.getBoundingClientRect().top - titleBounds.bottom,
              first: height(first),
              intrinsic: height(first.firstElementChild),
              second: height(second),
              header: nextHeader.getBoundingClientRect().top,
              scroll: scroller.scrollTop,
              maxScroll: scroller.scrollHeight - scroller.clientHeight,
              moving: Boolean(panel || icon || active(nested) || active(second)),
              angle: new globalThis.DOMMatrixReadOnly(
                globalThis.getComputedStyle(chevron).transform,
              ).b,
            };
          };

          async function until(predicate) {
            const deadline = performance.now() + 10_000;
            while (!predicate()) {
              if ((await frame()) > deadline)
                throw new Error(`${scenario}: geometry did not settle`);
            }
          }

          await globalThis.document.fonts.ready;
          const reduced = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (scenario === 'switch') element('load').click();
          if (scenario === 'switch' || scenario === 'late') {
            header.click();
            await until(() => first.getAttribute('aria-hidden') === 'false');
            // React commits the disclosure before the observers install its animation.
            await frame();
            await until(() => !active(first));
          }
          if (scenario === 'switch') scroller.scrollTop = scroller.scrollHeight;
          const frames = [sample(await frame())];

          // Trigger overlapping transitions at a measured fraction of the open row.
          const overlaps = ['opening', 'nested', 'reverse'].includes(scenario);
          let triggered = !overlaps;
          let action = 1;
          const deadline = performance.now() + 10_000;
          const sought = new Set();
          function sampleTransition(time) {
            const current = sample(time);
            frames.push(current);
            // A slow machine can skip every intermediate frame. Seek each transition to about a
            // third of its height and read it synchronously, so it is always part of the samples.
            const panel = active(first);
            if (panel && !sought.has(panel) && scenario !== 'switch') {
              sought.add(panel);
              const animations = [panel, active(chevron)].filter(Boolean);
              const progress = () => panel.effect.getComputedTiming().progress;
              for (let step = 1; step < 20 && progress() < 1 / 3; step += 1)
                for (const animation of animations)
                  animation.currentTime = (duration(animation) * step) / 20;
              frames.push(sample(current.time));
            }
            const latest = frames.at(-1);
            if (!triggered && latest.first >= latest.intrinsic / 3 && latest.first > 0) {
              if (scenario === 'opening') element('load').click();
              if (scenario === 'nested') element('nested-header').click();
              if (scenario === 'reverse') header.click();
              triggered = true;
              action = frames.length;
            }
            return current;
          }

          // A delayed first frame can already be past the reversal point or even the end.
          // Sample both animations in the microtask that observes their installation.
          const reversal = new globalThis.MutationObserver(() => {
            if (active(first)) sampleTransition(performance.now());
          });
          if (scenario === 'reverse' && !reduced)
            reversal.observe(first, { attributes: true, attributeFilter: ['data-motion'] });

          if (scenario === 'switch') nextHeader.click();
          else if (scenario === 'late') element('load').click();
          else header.click();

          let stable = 0;
          while (stable < 3) {
            const time = await frame();
            const previous = frames.at(-1);
            const current = sampleTransition(time);
            const unchanged = ['first', 'second', 'header', 'scroll'].every(
              (key) => current[key] === previous[key],
            );
            stable = triggered && unchanged && !current.moving ? stable + 1 : 0;
            if (current.time > deadline) throw new Error(`${scenario}: frame sampling timed out`);
          }
          if (scenario === 'nested' && !reduced) {
            const nestedHeader = element('nested-header');
            for (let toggle = 0; toggle < 4; toggle += 1) {
              nestedHeader.click();
              await new Promise((resolve) => setTimeout(resolve, 350));
            }
            await until(() => !active(nested));
          }
          reversal.disconnect();
          // ResizeObserver reports loop errors at the window boundary after delivery.
          // Let one frame pass after all panel animations settle before checking them.
          await frame();

          return {
            frames,
            action,
            timeline: [...timeline.values()],
            nested: height(nested),
            independent: element('independent-header').getAttribute('aria-expanded'),
            reduced,
            resizeErrors: globalThis.accordionResizeErrors,
          };
        }, scenario);

        const label = `${browserName}, ${reducedMotion}, ${scenario}`;
        const { frames, timeline, action } = result;
        assert.deepEqual(result.resizeErrors, [], `${label}: ResizeObserver loop errors`);
        const initial = frames[0];
        const final = frames.at(-1);
        const closed = scenario === 'reverse' || scenario === 'switch';
        assert.equal(result.independent, 'true', label);
        assert.equal(result.reduced, reducedMotion === 'reduce', label);
        assert.ok(Math.abs(final.first - (closed ? 0 : final.intrinsic)) <= 1, label);
        assert.ok(Math.abs(final.angle - (closed ? 0 : 1)) <= 0.01, label);

        // At density M the independent section retains Bodywork's k16/k8
        // heading margins even while the preceding group and scroll offset move.
        for (const current of frames) {
          assert.ok(Math.abs(current.aboveTitle - 16) < 0.1, label);
          assert.ok(Math.abs(current.belowTitle - 8) < 0.1, label);
        }

        if (scenario !== 'switch') {
          for (const current of frames) {
            assert.equal(current.scroll, 0, label);
            assert.ok(
              Math.abs(current.header - initial.header - (current.first - initial.first)) <= 1,
              label,
            );
          }
        }

        if (result.reduced) {
          assert.ok(
            frames.every(({ moving }) => !moving),
            label,
          );
          const afterCommit = frames[action + 1];
          assert.equal(afterCommit.first, final.first, label);
          assert.equal(afterCommit.scroll, final.scroll, label);
          assert.equal(afterCommit.header, final.header, label);
          assert.equal(afterCommit.angle, final.angle, label);
          continue;
        }

        if (scenario === 'late' || scenario === 'opening') {
          const before = frames[action - 1];
          const growth = frames.slice(action);
          const total = final.first - before.first;
          assert.ok(total > 1600, `${label}: expected a long list, grew by ${total}px`);
          // A busy runner can skip frames. Check every sampled height against
          // the eased animation instead of assuming a minimum frame rate.
          assert.ok(
            growth.some(({ progress }) => progress > 0 && progress < 1),
            `${label}: no intermediate animation progress in ${growth.length} frames`,
          );
          let animated = false;
          for (const current of growth) {
            const elapsed = current.time - before.time;
            // Idle frames may precede the resize or follow the completed animation.
            const progress = current.progress ?? (animated ? 1 : 0);
            animated ||= current.progress !== undefined;
            const expected = before.first + total * progress;
            assert.ok(
              Math.abs(current.first - expected) <= 1,
              `${label}: after ${elapsed}ms at progress ${progress}, ` +
                `expected ${expected}px, got ${current.first}px (from ${before.first}px to ${final.first}px)`,
            );
          }
        }
        if (scenario === 'switch') {
          assert.ok(initial.scroll > 1500 && final.scroll === 0, label);
          for (const [index, current] of frames.slice(1).entries()) {
            const previous = frames[index];
            assert.ok(
              Math.abs(current.scroll - Math.min(initial.scroll, current.maxScroll)) <= 1,
              label,
            );
            assert.ok(
              Math.abs(current.header - previous.header) <=
                100 * Math.max(1, (current.time - previous.time) / 16),
              label,
            );
          }
        }
        if (scenario === 'nested') {
          assert.equal(timeline.length, 1, label);
          assert.ok(result.nested > 100, label);
        }
        if (scenario === 'reverse') {
          assert.equal(timeline.length, 2, label);
          assert.ok(timeline[1][0] < timeline[0][0] * 0.8, label);
          const before = frames[action - 1];
          const distance = before.intrinsic * (timeline[1][0] / timeline[0][0]);
          assert.ok(
            Math.abs(distance - before.first) <= 1,
            `${label}: reversal duration implies ${distance}px for a visible ${before.first}px`,
          );
          assert.ok(
            timeline.every(([panel, icon]) => panel === icon),
            label,
          );
        }
      }
      console.log(`${browserName}: Accordion header and scroll frames passed (${reducedMotion}).`);
    }
  } finally {
    await page.close();
  }
}
