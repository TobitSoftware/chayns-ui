import { forwardRef, useState, type ComponentPropsWithRef, type CSSProperties } from 'react';
import ComboBox from '../combo-box/ComboBox.js';
import Icon from '../icon/Icon.js';
import Popup from '../popup/Popup.js';
import TextField from '../text-field/TextField.js';
import { PortalTargetProvider } from '../theme-scope/ThemeScope.js';
import ColorArea from './ColorArea.js';
import ColorRange from './ColorRange.js';
import { parseColor, toHex, toRgb, type Hsva } from './color-utils.js';

export interface ColorPickerLabels {
  /** Names the area for saturation and brightness. */
  color: string;
  saturation: string;
  brightness: string;
  hue: string;
  /** Names the choice between Hex and RGB. */
  format: string;
  hex: string;
  rgb: string;
  invalid: string;
}
export type ColorPickerProps = Omit<
  ComponentPropsWithRef<'button'>,
  | 'children'
  | 'type'
  | 'value'
  | 'aria-controls'
  | 'aria-expanded'
  | 'aria-haspopup'
  | 'dangerouslySetInnerHTML'
  | 'aria-labelledby'
> & {
  /** #RRGGBB, or #RRGGBBAA with alpha. */
  value: string;
  /** Runs once a color is chosen: on release, valid input or palette choice. */
  onValueChange: (hex: string) => void;
  /** Defaults to nine grays and nine colors. An empty array hides them. */
  presets?: readonly string[];
} & ({ label: string } | { 'aria-label': string; label?: never }) &
  (
    | {
        alpha: true;
        labels: ColorPickerLabels & {
          opacity: string;
          /** Localizes an opacity from 0 to 255. */
          formatOpacity: (byte: number) => string;
        };
      }
    | { alpha?: false; labels: ColorPickerLabels }
  ) &
  (
    | {
        /** Own colors after the presets. The application stores them. */
        savedColors: readonly string[];
        onSavedColorsChange: (colors: string[]) => void;
        labels: { saveColor: string };
      }
    | { savedColors?: never; onSavedColorsChange?: never }
  );

const maxSavedColors = 9;
const defaultPresets = [
  '#000000',
  '#424242',
  '#616161',
  '#757575',
  '#9e9e9e',
  '#bdbdbd',
  '#e0e0e0',
  '#eeeeee',
  '#ffffff',
  '#f44336',
  '#ff9800',
  '#ffeb3b',
  '#8bc34a',
  '#4caf50',
  '#009688',
  '#0f6d7e',
  '#03a9f4',
  '#1565c0',
];
const black: Hsva = { h: 0, s: 0, v: 0, a: 1 };

const colorStyle = (color: string) => ({ '--chayns-color-picker-color': color }) as CSSProperties;

const ColorPicker = forwardRef<HTMLButtonElement, ColorPickerProps>(
  function ColorPicker(props, ref) {
    const {
      label,
      'aria-label': ariaLabel,
      value,
      onValueChange,
      presets,
      savedColors = [],
      onSavedColorsChange,
      alpha,
      labels,
      className,
      style,
      ...button
    } = props;
    const [open, setOpen] = useState(false);
    const [overlayTarget, setOverlayTarget] = useState<HTMLDivElement | null>(null);
    const [format, setFormat] = useState('hex');
    // Keeps what a hex value cannot express, such as the hue of gray, until value moves on.
    const [draft, setDraft] = useState<{ base: string; color: Hsva }>();
    const [text, setText] = useState<string>();
    const [percent, setPercent] = useState<string>();

    const palette = [
      ...(presets ?? defaultPresets.map((hex) => (alpha ? `${hex}ff` : hex))),
      ...savedColors,
    ];
    const valid = alpha ? /^#[\da-f]{8}$/i : /^#[\da-f]{6}$/i;
    if (![value, ...palette].every((hex) => valid.test(hex)))
      throw new TypeError('Invalid ColorPicker hex value');

    const name = ariaLabel ?? label;
    const current = value.toLowerCase();
    const color =
      draft?.base === current ? draft.color : (parseColor(value, black, { alpha: true }) ?? black);
    const opaque = toHex(color);
    const shown = toHex(color, alpha);
    const swatches = palette
      .map((hex) => [hex.toLowerCase(), hex] as const)
      .filter(([key], index, all) => all.findIndex(([other]) => other === key) === index);
    const isKnown = swatches.some(([key]) => key === shown);

    const preview = (next: Hsva) => setDraft({ base: current, color: next });
    function commit(next: Hsva, hex = toHex(next, alpha)) {
      setDraft({ base: hex.toLowerCase(), color: next });
      if (hex.toLowerCase() !== current) onValueChange(hex);
    }
    function reset() {
      setDraft(undefined);
      setText(undefined);
      setPercent(undefined);
    }
    function changeOpen(next: boolean) {
      setOpen(next);
      if (!next) reset();
    }
    function settleText() {
      if (text === undefined) return;
      const next = parseColor(text, color, { alpha: !!alpha, short: true });
      if (next) commit(next);
      setText(undefined);
    }

    const invalid = text !== undefined && !parseColor(text, color, { alpha: !!alpha });

    return (
      <Popup interactiveContent open={open} onOpenChange={changeOpen}>
        <Popup.Trigger
          {...button}
          ref={ref}
          aria-label={[name, value].join(' ')}
          className={['chayns-color-picker__trigger', className].filter(Boolean).join(' ')}
          style={{ ...style, ...colorStyle(value) }}
        >
          {null}
        </Popup.Trigger>
        <Popup.Content
          aria-label={name}
          className="chayns-color-picker"
          style={{ ...colorStyle(opaque), '--chayns-color-picker-hue': color.h } as CSSProperties}
        >
          <ColorArea
            color={color}
            labels={labels}
            onPreview={preview}
            onCommit={commit}
            onCancel={() => setDraft(undefined)}
          />
          <ColorRange
            aria-label={labels.hue}
            className="chayns-color-picker__range chayns-color-picker__range--hue"
            max={359}
            value={Math.round(color.h) % 360}
            onPreview={(h) => preview({ ...color, h })}
            onCommit={(h) => commit({ ...color, h })}
          />
          {alpha && (
            <ColorRange
              aria-label={labels.opacity}
              aria-valuetext={labels.formatOpacity(Math.round(color.a * 255))}
              className="chayns-color-picker__range chayns-color-picker__range--alpha"
              max={255}
              value={Math.round(color.a * 255)}
              onPreview={(byte) => preview({ ...color, a: byte / 255 })}
              onCommit={(byte) => commit({ ...color, a: byte / 255 })}
            />
          )}
          <div className="chayns-color-picker__fields" data-alpha={alpha ? '' : undefined}>
            {/* The Popup would treat a list outside of its own content as an outside press. */}
            <PortalTargetProvider value={overlayTarget}>
              <ComboBox
                aria-label={labels.format}
                value={format}
                onValueChange={(next) => {
                  setFormat(next);
                  setText(undefined);
                }}
              >
                <ComboBox.Option value="hex">Hex</ComboBox.Option>
                <ComboBox.Option value="rgb">RGB</ComboBox.Option>
              </ComboBox>
            </PortalTargetProvider>
            <TextField
              size="compact"
              aria-label={format === 'hex' ? labels.hex : labels.rgb}
              autoComplete="off"
              dir="ltr"
              error={invalid ? labels.invalid : undefined}
              spellCheck={false}
              value={text ?? (format === 'hex' ? opaque.toUpperCase() : toRgb(color).join(', '))}
              onBlur={settleText}
              onChange={(event) => {
                const input = event.currentTarget.value;
                setText(input);
                const next = parseColor(input, color, { alpha: !!alpha });
                if (next) commit(next);
              }}
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || event.nativeEvent.isComposing) return;
                event.preventDefault();
                settleText();
              }}
            />
            {alpha && (
              <TextField
                size="compact"
                aria-label={labels.opacity}
                max={100}
                min={0}
                required
                type="number"
                unit={{ symbol: '%', label: '%' }}
                value={percent ?? Math.round(color.a * 100)}
                onBlur={() => setPercent(undefined)}
                onChange={(event) => {
                  const input = event.currentTarget;
                  setPercent(input.value);
                  if (input.value !== '' && input.valueAsNumber >= 0 && input.valueAsNumber <= 100)
                    commit({ ...color, a: input.valueAsNumber / 100 });
                }}
              />
            )}
            <div className="chayns-color-picker__overlays" dir="ltr" ref={setOverlayTarget} />
          </div>
          {(swatches.length > 0 || onSavedColorsChange) && (
            <div className="chayns-color-picker__palette">
              {swatches.map(([key, hex]) => (
                <button
                  key={key}
                  type="button"
                  aria-label={hex.toUpperCase()}
                  aria-pressed={key === shown}
                  className="chayns-color-picker__swatch"
                  style={colorStyle(hex)}
                  onClick={() => {
                    commit(parseColor(hex, color, { alpha: true }) ?? color, hex);
                    changeOpen(false);
                  }}
                />
              ))}
              {onSavedColorsChange && (
                <button
                  type="button"
                  aria-disabled={isKnown || undefined}
                  aria-label={labels.saveColor}
                  className="chayns-color-picker__save"
                  onClick={() => {
                    if (!isKnown)
                      onSavedColorsChange([...savedColors, shown].slice(-maxSavedColors));
                  }}
                >
                  <Icon icon="fa-plus" />
                </button>
              )}
            </div>
          )}
        </Popup.Content>
      </Popup>
    );
  },
);
ColorPicker.displayName = 'ColorPicker';
export default ColorPicker;
