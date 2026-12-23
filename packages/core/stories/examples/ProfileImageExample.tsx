import { useEffect, useId, useRef, useState } from 'react';
import Accordion from '../../src/components/accordion/Accordion.js';
import AccordionGroup from '../../src/components/accordion-group/AccordionGroup.js';
import Avatar from '../../src/components/avatar/Avatar.js';
import Badge from '../../src/components/badge/Badge.js';
import Button from '../../src/components/button/Button.js';
import ProfileImagePicker from '../../src/components/profile-image-picker/ProfileImagePicker.js';
import type { ProfileImagePickerProps } from '../../src/components/profile-image-picker/ProfileImagePicker.types.js';
import TextArea from '../../src/components/text-area/TextArea.js';
import TextField from '../../src/components/text-field/TextField.js';
import './profile-image-example.css';

export default function ProfileImageExample({
  src,
  name,
  onUpload,
  onDelete,
  sideKick,
  ...props
}: ProfileImagePickerProps & { sideKick?: boolean }) {
  const [image, setImage] = useState(src);
  const [first, setFirst] = useState('Agent');
  const [last, setLast] = useState('mit beschränkter Sichtbarkeit');
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const personality = useId();
  const agent = [first, last].join(' ').trim() || name;

  useEffect(() => {
    if (image && image !== src) return () => URL.revokeObjectURL(image);
  }, [image, src]);

  async function upload(file: File) {
    const url = URL.createObjectURL(file);
    try {
      const preview = new Image();
      preview.src = url;
      await preview.decode();
      await onUpload(file);
      if (dialog.current) setImage(url);
      else URL.revokeObjectURL(url);
    } catch (error) {
      URL.revokeObjectURL(url);
      throw error;
    }
  }

  async function remove() {
    const confirmation = dialog.current!;
    confirmation.returnValue = '';
    confirmation.showModal();
    await new Promise<void>((resolve) => {
      confirmation.addEventListener('close', () => resolve(), { once: true });
    });
    if (confirmation.returnValue === 'remove') {
      await onDelete();
      setImage(undefined);
    }
  }

  const picker = (
    <>
      <ProfileImagePicker
        {...props}
        src={image}
        name={sideKick ? agent : name}
        onUpload={upload}
        onDelete={remove}
      />
      <dialog className="chayns-profile-image-confirm" ref={dialog} aria-labelledby={title}>
        <form method="dialog">
          <strong id={title}>Profilbild löschen?</strong>
          <div>
            <Button type="submit" variant="ghost" value="cancel">
              Abbrechen
            </Button>
            <Button type="submit" variant="danger" value="remove">
              Löschen
            </Button>
          </div>
        </form>
      </dialog>
    </>
  );

  if (!sideKick) return picker;

  return (
    <div className="chayns-profile-image-example">
      <Accordion defaultOpen>
        <Accordion.Head>
          <Accordion.Head.Content title="Meine Agents" />
          <Accordion.Head.Trailing>
            <Badge>84</Badge>
          </Accordion.Head.Trailing>
        </Accordion.Head>
        <Accordion.Content>
          <Accordion
            defaultOpen
            title={agent}
            leading={
              <Avatar aria-hidden name={agent} size="small" {...(image ? { src: image } : {})} />
            }
          >
            <Accordion.Content>
              <div className="chayns-profile-image-example__heading">Grundlagen und Verhalten</div>
              <AccordionGroup defaultOpenId={personality}>
                <Accordion id={personality} title="Persönlichkeit">
                  <Accordion.Content>
                    <div className="chayns-profile-image-example__form">
                      <div className="chayns-profile-image-example__grid">
                        {picker}
                        <div className="chayns-profile-image-example__names">
                          <TextField
                            placeholder="Vorname"
                            value={first}
                            onChange={(event) => setFirst(event.currentTarget.value)}
                          />
                          <TextField
                            placeholder="Nachname"
                            value={last}
                            onChange={(event) => setLast(event.currentTarget.value)}
                          />
                        </div>
                        <TextField placeholder="Alter" inputMode="numeric" />
                        <TextField placeholder="Job-Titel" />
                        <div className="chayns-profile-image-example__description">
                          <TextArea placeholder="Beschreibung" rows={4} />
                        </div>
                      </div>
                    </div>
                  </Accordion.Content>
                </Accordion>
                <Accordion title="Modell" disabled />
                <Accordion title="Autonomie" disabled />
              </AccordionGroup>
            </Accordion.Content>
          </Accordion>
        </Accordion.Content>
      </Accordion>
    </div>
  );
}
