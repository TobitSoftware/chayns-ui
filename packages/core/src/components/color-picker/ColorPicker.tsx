import { forwardRef, useState, type ComponentPropsWithRef } from 'react';
import Button from '../button/Button.js';
import Popup from '../popup/Popup.js';
import Slider from '../slider/Slider.js';
import TextField from '../text-field/TextField.js';

export interface ColorPickerLabels {
  color: string;
  hex: string;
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
  value: string;
  onValueChange: (hex: string) => void;
  presets?: readonly string[];
} & ({ label: string } | { 'aria-label': string; label?: never }) &
  (
    | {
        alpha: true;
        labels: ColorPickerLabels & { opacity: string; formatOpacity: (byte: number) => string };
      }
    | { alpha?: false; labels: ColorPickerLabels }
  );

function Swatch({ hex }: { hex: string }) {
  return (
    <span aria-hidden className="chayns-color-picker__swatch" style={{ backgroundColor: hex }} />
  );
}
Swatch.displayName = 'ColorPickerSwatch';
const ColorPicker = forwardRef<HTMLButtonElement, ColorPickerProps>(
  function ColorPicker(props, ref) {
    const {
      label,
      'aria-label': ariaLabel,
      value,
      onValueChange,
      presets = [],
      alpha,
      labels,
      ...button
    } = props;
    const [draft, setDraft] = useState<{ base: string; text: string }>();
    const valid = alpha ? /^#[\da-f]{8}$/i : /^#[\da-f]{6}$/i;
    if (!valid.test(value) || presets.some((hex) => !valid.test(hex)))
      throw new TypeError('Invalid ColorPicker hex value');
    const name = ariaLabel ?? label;
    const text = draft?.base === value ? draft.text : value;
    function select(hex: string) {
      setDraft(undefined);
      if (hex !== value) onValueChange(hex);
    }
    return (
      <Popup interactiveContent onOpenChange={() => setDraft(undefined)}>
        <Popup.Trigger asChild ref={ref}>
          <Button {...button} variant="outline" aria-label={[name, value].join(' ')}>
            <Swatch hex={value} />
            {value}
          </Button>
        </Popup.Trigger>
        <Popup.Content aria-label={name} className="chayns-color-picker">
          {presets.length > 0 && (
            <div className="chayns-color-picker__presets">
              {Array.from(new Set(presets)).map((hex) => (
                <Button
                  key={hex}
                  variant="outline"
                  aria-pressed={hex.toLowerCase() === value.toLowerCase()}
                  onClick={() => select(hex)}
                >
                  <Swatch hex={hex} />
                  {hex}
                </Button>
              ))}
            </div>
          )}
          <input
            type="color"
            aria-label={labels.color}
            value={value.slice(0, 7)}
            onChange={(event) => select(event.currentTarget.value + value.slice(7))}
          />
          <TextField
            placeholder={labels.hex}
            value={text}
            error={valid.test(text) ? undefined : labels.invalid}
            onChange={(event) => {
              const next = event.currentTarget.value;
              if (valid.test(next)) select(next);
              else setDraft({ base: value, text: next });
            }}
          />
          {alpha && (
            <Slider
              label={labels.opacity}
              min={0}
              max={255}
              step={1}
              value={parseInt(value.slice(7), 16)}
              formatValue={labels.formatOpacity}
              onChange={(event) =>
                select(
                  value.slice(0, 7) +
                    event.currentTarget.valueAsNumber.toString(16).padStart(2, '0'),
                )
              }
            />
          )}
        </Popup.Content>
      </Popup>
    );
  },
);
ColorPicker.displayName = 'ColorPicker';
export default ColorPicker;
