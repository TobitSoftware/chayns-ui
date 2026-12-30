import { readFile } from 'node:fs/promises';
import { chromium, webkit } from 'playwright';

const [storybook, sourceHtml, sourceCss] = process.argv.slice(2);
if (!storybook || !sourceHtml || !sourceCss)
  throw new Error(
    'Usage: node tooling/compare-bodywork.mjs STORYBOOK_URL BODYWORK_HTML TOBIT_DS_CSS',
  );

const html = await readFile(sourceHtml, 'utf8');
const css = await readFile(sourceCss, 'utf8');
const fonts = await readFile(new URL('../packages/tokens/dist/fonts.css', import.meta.url), 'utf8');
// Compare CSS on equivalent elements. Content-dependent widths, application accent
// calibration and deliberately different hit areas are outside these measurements.
const surfaces = 'paddingTop paddingRight borderTopWidth borderTopLeftRadius';
const text = 'fontSize fontWeight lineHeight';
const box = 'width height borderTopLeftRadius';
const pairs = [
  [
    'core-calendardatepicker--sunday-first',
    '.chayns-calendar-date-picker__toolbar button',
    '#picker button:has(.fa-chevron-left)',
    box + ' fontSize borderTopWidth',
  ],
  [
    'core-textfield--with-unit',
    '.chayns-text-field__control',
    '#inputs input[inputmode="decimal"]',
    'unitSpace borderTopWidth fontSize',
  ],
  [
    'core-textfield--with-unit',
    '.chayns-text-field__unit',
    '#inputs .ff-suffix',
    'unitInset fontSize lineHeight',
  ],
  [
    'core-fileupload--upload-states',
    '.chayns-file-upload__zone',
    '#picker [style*="2px dashed"][style*="--k26"]',
    'paddingTop paddingRight borderTopLeftRadius borderTopStyle transitionDuration',
  ],
  [
    'core-fileupload--upload-states',
    '.chayns-file-upload__choose',
    '#picker button:has(.fa-folder-open)',
    surfaces + ' ' + text,
  ],
  [
    'core-timeline--activity',
    '.chayns-timeline__icon',
    '#karten [style*="width:var(--k32)"][style*="border:2px solid var(--surface)"]',
    'borderRadius borderTopWidth fontSize',
  ],
  [
    'core-sectionstate--states',
    '.chayns-section-state[data-state="empty"]',
    '#status [style*="1px dashed"][style*="--k26"]',
    'paddingTop paddingRight borderTopLeftRadius borderTopWidth borderTopStyle',
  ],
  [
    'core-verificationbadge--verified-identity',
    '.chayns-verification-badge',
    '#status .badge-verify',
    'width height fontSize borderRadius',
  ],

  [
    'core-banner--success',
    '.chayns-banner',
    '#status sc-for[as="b"] > div[style*="gap:var(--k13)"]',
    'gap paddingTop paddingLeft borderRadius',
  ],
  [
    'core-segmentedcontrol--default',
    '.chayns-segmented-control__indicator',
    '#buttons [style*="transform:{{ segIndicator"]',
    'borderRadius transitionDuration',
  ],
  [
    'core-avatargroup--default',
    '.chayns-avatar',
    '#medien .avatar[style*="width:var(--ctrl-h)"]',
    'width height',
  ],
  [
    'core-splitbutton--primary',
    '.chayns-split-button__trigger',
    '#buttons button:has(.fa-chevron-down)',
    'paddingTop paddingRight fontSize fontWeight lineHeight',
  ],
  [
    'core-accordion--standalone',
    '.chayns-accordion',
    '#accordions [style*="border-radius:12px"][style*="border:1px"]',
    'borderRadius',
  ],

  [
    'core-button--all-variants',
    '.chayns-button--primary',
    '#buttons .btn-primary',
    surfaces + ' ' + text,
  ],
  [
    'core-button--all-variants',
    '.chayns-button--outline',
    '#buttons .btn-outline',
    surfaces + ' ' + text,
  ],
  [
    'core-button--all-variants',
    '.chayns-button--ghost',
    '#buttons .btn-ghost',
    surfaces + ' ' + text,
  ],
  [
    'core-button--all-variants',
    '.chayns-button--danger',
    '#buttons .btn-danger',
    surfaces + ' ' + text,
  ],
  ['core-iconbutton--attachment', '.chayns-icon-button', '#buttons .icon-btn', box],
  [
    'core-textfield--default',
    '.chayns-text-field__input',
    '#inputs .ff input',
    surfaces + ' ' + text,
  ],
  [
    'core-textfield--default',
    '.chayns-text-field__label',
    '#inputs .ff label',
    'left fontSize lineHeight transitionDuration',
  ],
  [
    'core-textarea--default',
    '.chayns-text-area__input',
    '#inputs .ff-area textarea',
    surfaces + ' minHeight ' + text,
  ],
  [
    'core-checkbox--default',
    '.chayns-checkbox__control',
    '#picker .checkbox-box[style*="width:var(--k20)"]',
    box + ' transitionDuration',
  ],
  [
    'core-radiogroup--default',
    '.chayns-radio__control',
    '#picker [style*="width:var(--k20); height:var(--k20); border-radius:50%"]',
    box,
  ],
  [
    'core-switch--default',
    '.chayns-switch__control',
    '#picker [style*="width:42px; height:24px; border-radius:999px"]',
    box + ' paddingTop transitionDuration',
  ],
  [
    'core-stepper--default',
    '.chayns-stepper__button',
    '#picker button:has(.fa-minus)',
    'width height fontSize transitionDuration',
  ],
  [
    'core-badge--status',
    '.chayns-badge',
    '#status .badge',
    'gap paddingTop paddingLeft fontSize fontWeight borderRadius',
  ],
  [
    'core-card--default',
    '.chayns-card',
    '#karten .card.lift',
    'borderTopWidth borderRadius transitionDuration',
  ],
  [
    'core-breadcrumb--default',
    '.chayns-breadcrumb__list',
    '#navigation .ds-breadcrumb',
    'gap fontSize',
  ],
  [
    'core-progress--default',
    '.chayns-progress__bar',
    '#daten [style^="height:8px; border-radius:999px"]',
    'height borderRadius',
  ],
  [
    'core-pagination--default',
    '.chayns-pagination__arrow',
    '#navigation button:has(.fa-chevron-left)',
    'height borderTopWidth borderRadius fontSize',
  ],
  [
    'core-pagination--default',
    '.chayns-pagination__page',
    '#navigation sc-for[as="p"] button',
    'height minWidth borderRadius fontSize fontWeight',
  ],
  ['core-skeleton--default', '.chayns-skeleton', '#daten .skel', 'borderRadius'],
  [
    'core-spinner--default',
    '.chayns-spinner',
    '#daten .ds-spin',
    'borderTopWidth borderRadius animationDuration',
  ],
  [
    'core-datatable--wide',
    '.chayns-data-table__table thead tr',
    '#daten .data-table-head',
    'height paddingLeft fontSize letterSpacing',
  ],
  [
    'core-datatable--wide',
    '.chayns-data-table__table tbody tr',
    '#daten .trow',
    'height paddingLeft borderTopWidth',
  ],
  [
    'core-messagebox--neutral',
    '.chayns-message-box',
    '#status .message-box',
    surfaces + ' gap backgroundColor',
  ],
  ['core-messagebox--warning', '.chayns-message-box__text', '#status .message-box-text', text],
  [
    'core-messagebox--admin',
    '.chayns-message-box__icon',
    '#status .message-box-icon',
    box + ' fontSize',
  ],
  [
    'business-sidekickinput--default',
    '.chayns-message-composer__surface',
    '#ki-sidekick .sk-variants .sk-input',
    surfaces + ' gap height transitionDuration',
  ],
  [
    'business-sidekickinput--one-line',
    '.chayns-message-composer__surface',
    '#ki-sidekick .sk-variants .sk-input--1line',
    surfaces + ' height transitionDuration',
  ],
  [
    'business-sidekickinput--default',
    '.chayns-message-composer__add',
    '#ki-sidekick .sk-attach',
    box + ' fontSize',
  ],
  [
    'business-sidekickinput--default',
    '.chayns-message-composer__chip',
    '#ki-sidekick .sk-chip',
    'height borderTopLeftRadius paddingLeft fontSize',
  ],
];

async function values(page, selector, properties) {
  return page
    .locator(selector)
    .first()
    .evaluate((element, properties) => {
      const view = element.ownerDocument.defaultView;
      const style = view.getComputedStyle(element);
      // Bodywork uses input padding and absolute positioning. TextField splits
      // the same space between the native input and its in-flow unit label.
      function value(property) {
        if (property === 'unitSpace') {
          const input = element.querySelector('input');
          if (!input) return parseFloat(style.paddingRight).toFixed(1);
          const unit = element.querySelector('.chayns-text-field__unit');
          return (
            unit.getBoundingClientRect().width +
            parseFloat(view.getComputedStyle(input).paddingRight)
          ).toFixed(1);
        }
        if (property === 'unitInset') {
          if (style.position === 'absolute') return parseFloat(style.right);
          const frame = view.getComputedStyle(element.parentElement);
          return Math.round(parseFloat(style.paddingRight) + parseFloat(frame.borderRightWidth));
        }
        return style[property];
      }
      return Object.fromEntries(
        properties.split(' ').map((property) => [property, value(property)]),
      );
    }, properties);
}

let failures = 0;
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1,
    });
    const reference = await browser.newPage({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1,
    });
    // The design document contains custom-element templates. Use their actual example
    // markup and inline styles without running its application, APIs or image requests.
    const sections = [...html.matchAll(/<section id="[^"]+"[\s\S]*?<\/section>/g)].map(
      ([section]) =>
        section
          .replace(/\s(?:src|srcset|on[a-z]+)="[^"]*"/gi, '')
          // The live Bodywork file example supplies this token for idle drop zones.
          .replaceAll('{{ uploadBorderColor }}', 'var(--input-border)'),
    );
    await reference.setContent(sections.join('\n'));
    // The static variant cards substitute a span for the live editable field.
    // Use Bodywork's actual textarea for the empty interactive Storybook cases.
    // In WebKit its minimum line height can differ from the span by 1/64px.
    await reference
      .locator('#ki-sidekick .sk-variants .sk-input-ph')
      .evaluateAll((placeholders) => {
        for (const placeholder of placeholders) {
          const oneLine = placeholder.closest('.sk-input--1line');
          const textarea = placeholder.ownerDocument
            .querySelector(oneLine ? '#sk-live-field-1' : '#sk-live-field')
            .cloneNode();
          textarea.removeAttribute('id');
          textarea.removeAttribute('value');
          placeholder.replaceWith(textarea);
        }
      });
    await reference.addStyleTag({ content: fonts });
    await reference.addStyleTag({ content: css });
    await reference.addStyleTag({
      content: 'html {font-family:Roboto,sans-serif; font-size:var(--fs-body)}',
    });
    for (const density of ['s', 'm', 'l']) {
      await reference.locator('html').evaluate((root, density) => {
        root.className = 'size-' + density;
      }, density);
      await reference.evaluate(() => globalThis.document.fonts.ready.then(() => undefined));
      let activeStory;
      for (const [story, selector, source, properties] of pairs) {
        if (activeStory !== story) {
          const url = new URL('iframe.html', storybook);
          url.search = new URLSearchParams({
            id: story,
            viewMode: 'story',
            globals: 'density:' + density,
          }).toString();
          await page.goto(url.href, { waitUntil: 'domcontentloaded' });
          await page.locator('body.sb-show-main #storybook-root > *').first().waitFor();
          await page.locator('html.theme-density-' + density).waitFor();
          await page.evaluate(() => globalThis.document.fonts.ready.then(() => undefined));
          activeStory = story;
        }
        const [actual, expected] = await Promise.all([
          values(page, selector, properties),
          values(reference, source, properties),
        ]);
        for (const [name, value] of Object.entries(expected)) {
          if (actual[name] !== value) {
            failures++;
            console.error(
              `${engine.name()} ${density} ${selector} ${name}: Storybook ${actual[name]}, Bodywork ${value}`,
            );
          }
        }
      }
    }
    console.log(
      `${engine.name()} ${browser.version()}: ${pairs.length} reference pairs across S, M and L`,
    );
  } finally {
    await browser.close();
  }
}
process.exitCode = failures ? 1 : 0;
