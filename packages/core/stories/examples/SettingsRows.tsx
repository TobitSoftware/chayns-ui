import { useId, useState, type ReactNode } from 'react';
import ColorPicker from '../../src/components/color-picker/ColorPicker.js';
import ComboBox from '../../src/components/combo-box/ComboBox.js';
import RadioGroup from '../../src/components/radio-group/RadioGroup.js';
import Switch from '../../src/components/switch/Switch.js';
import TextField from '../../src/components/text-field/TextField.js';
import './SettingsRows.css';

function Row({
  title,
  help,
  group,
  children,
}: {
  title: string;
  help?: string;
  group?: boolean;
  children: (props: {
    id: string;
    'aria-labelledby': string;
    'aria-describedby'?: string;
  }) => ReactNode;
}) {
  const id = useId();
  const label = id + '-title';
  const description = id + '-help';
  return (
    <div className="settings-row">
      <div className="settings-text">
        {group ? (
          <span id={label}>{title}</span>
        ) : (
          <label id={label} htmlFor={id}>
            {title}
          </label>
        )}
        {help && (
          <div id={description} className="settings-help">
            {help}
          </div>
        )}
      </div>
      <div className="settings-control">
        {children({
          id,
          'aria-labelledby': label,
          ...(help && { 'aria-describedby': description }),
        })}
      </div>
    </div>
  );
}

export function SettingsRows() {
  const [channels, setChannels] = useState<string[]>([]);
  const [color, setColor] = useState('#005EB8');
  const id = useId();
  return (
    <div className="settings-list">
      <Row title="Startseite" help="Wird nach der Anmeldung geöffnet.">
        {(props) => (
          <ComboBox {...props} defaultValue="inbox">
            <ComboBox.Option value="inbox">Posteingang</ComboBox.Option>
            <ComboBox.Option value="projects">Projekte</ComboBox.Option>
          </ComboBox>
        )}
      </Row>
      <Row
        title="Benachrichtigungskanäle"
        help={channels.length ? channels.join(', ') : 'Keine Auswahl'}
      >
        {(props) => (
          <ComboBox
            {...props}
            multiple
            aria-describedby={channels.length ? undefined : props['aria-describedby']}
            onValueChange={(options) => setChannels(options.map((option) => option.props.value))}
          >
            {['E-Mail', 'Push', 'SMS', 'Desktop'].map((channel) => (
              <ComboBox.Option key={channel} value={channel}>
                {channel}
              </ComboBox.Option>
            ))}
          </ComboBox>
        )}
      </Row>
      <Row title="Anzeigename">
        {({ id, 'aria-labelledby': label }) => <TextField id={id} aria-labelledby={label} />}
      </Row>
      <Row title="Zusammenfassung" group help="Bestimme, wann Du neue Nachrichten erhältst.">
        {(props) => (
          <RadioGroup {...props} name={id} defaultValue="daily">
            <RadioGroup.Radio value="daily">Jeden Morgen vor dem ersten Termin</RadioGroup.Radio>
            <RadioGroup.Radio value="weekly">Am ersten Arbeitstag der Woche</RadioGroup.Radio>
          </RadioGroup>
        )}
      </Row>
      <div className="settings-row">
        <Switch
          aria-labelledby={id + '-switch'}
          aria-describedby={id}
          description={<span id={id}>Erstellt Vorschläge aus Deinen Nachrichten.</span>}
        >
          <span id={id + '-switch'}>Informationen automatisch erstellen</span>
        </Switch>
      </div>
      <Row title="Hauptfarbe" help="Bestimmt die Akzentfarbe.">
        {({ id, 'aria-describedby': description }) => (
          <ColorPicker
            id={id}
            aria-label="Hauptfarbe"
            aria-describedby={description}
            value={color}
            onValueChange={setColor}
            labels={{
              color: 'Sättigung und Helligkeit',
              saturation: 'Sättigung',
              brightness: 'Helligkeit',
              hue: 'Farbton',
              format: 'Farbformat',
              hex: 'Hex-Wert',
              rgb: 'RGB-Wert',
              invalid: 'Ungültiger Farbwert',
            }}
          />
        )}
      </Row>
    </div>
  );
}
