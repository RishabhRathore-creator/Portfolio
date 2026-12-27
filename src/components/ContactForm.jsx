import { useEffect, useRef, useState } from 'react';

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

  function updateField(event) {
    const { name, value } = event.target;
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
    <form className="contact-form reveal" data-reveal onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={updateField}
          ref={(element) => {
            fieldRefs.current.name = element;
          }}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          autoComplete="name"
        />
        {errors.name && (
          <p className="field-error" id="name-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={updateField}
          ref={(element) => {
            fieldRefs.current.email = element;
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          autoComplete="email"
          spellCheck={false}
        />
        {errors.email && (
          <p className="field-error" id="email-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={updateField}
          ref={(element) => {
            fieldRefs.current.message = element;
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          autoComplete="off"
        />
        {errors.message && (
          <p className="field-error" id="message-error">
            {errors.message}
          </p>
        )}
      </div>

      <button
        className="button button-primary"
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting && <span className="button-spinner" aria-hidden="true" />}
        {isSubmitting ? 'Sending…' : 'Send message'}
      </button>
      <p
        className={`form-status${status.state === 'error' ? ' error' : ''}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
