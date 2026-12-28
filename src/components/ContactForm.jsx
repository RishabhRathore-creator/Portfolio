import { useEffect, useRef, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';

const initialForm = { name: '', email: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const fieldRefs = useRef({});
  const isSubmitting = status.state === 'loading';
  const hasUnsavedChanges =
    Object.values(form).some((value) => value.length > 0) &&
    !isSubmitting &&
    status.state !== 'success';

  useEffect(() => {
    if (!hasUnsavedChanges) return undefined;

    function handleBeforeUnload(event) {
      event.preventDefault();
      event.returnValue = '';
    }

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function submit(event) {
    event.preventDefault();
    setStatus({ state: 'loading', message: 'Sending…' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors ?? {});
        const firstInvalidField = ['name', 'email', 'message'].find(
          (field) => result.errors?.[field]
        );
        if (firstInvalidField) {
          requestAnimationFrame(() => fieldRefs.current[firstInvalidField]?.focus());
        }
        setStatus({
          state: 'error',
          message: result.message ?? 'Unable to send your message.'
        });
        return;
      }

      setForm(initialForm);
      setStatus({ state: 'success', message: result.message });
    } catch {
      setStatus({
        state: 'error',
        message: 'The contact service is unavailable. Please use the email link.'
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <TextInput
        id="name"
        label="Name"
        htmlName="name"
        value={form.name}
        onChange={(value) => updateField('name', value)}
        ref={(element) => {
          fieldRefs.current.name = element;
        }}
        status={errors.name ? { type: 'error', message: errors.name } : undefined}
        statusVariant="detached"
        autoComplete="name"
        containerClassName="field"
        controlClassName="field-control"
        width="100%"
      />

      <TextInput
        id="email"
        label="Email"
        htmlName="email"
        type="email"
        value={form.email}
        onChange={(value) => updateField('email', value)}
        ref={(element) => {
          fieldRefs.current.email = element;
        }}
        status={errors.email ? { type: 'error', message: errors.email } : undefined}
        statusVariant="detached"
        autoComplete="email"
        hasSpellCheck={false}
        containerClassName="field"
        controlClassName="field-control"
        width="100%"
      />

      <TextArea
        id="message"
        label="Message"
        htmlName="message"
        value={form.message}
        onChange={(value) => updateField('message', value)}
        ref={(element) => {
          fieldRefs.current.message = element;
        }}
        status={errors.message ? { type: 'error', message: errors.message } : undefined}
        statusVariant="detached"
        autoComplete="off"
        rows={5}
        containerClassName="field"
        controlClassName="field-control"
        width="100%"
      />

      <Button
        label={
          isSubmitting
            ? 'Sending…'
            : status.state === 'success'
              ? 'Sent'
              : 'Send message'
        }
        type="submit"
        variant="primary"
        isLoading={isSubmitting}
        aria-busy={isSubmitting}
        className="button button-primary"
        width="100%"
      />
      <p
        className={`form-status${status.state === 'error' ? ' error' : ''}${status.state === 'success' ? ' success' : ''}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
