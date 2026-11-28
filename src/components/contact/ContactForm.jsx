import { useState } from 'react';
import { email, web3formsKey } from '../../data/social';
import Icon from '../ui/Icon';

export const ENDPOINT = 'https://api.web3forms.com/submit';

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', wide: true },
];

const draftUrl = ({ name, email: from, subject, message }) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `${message}\n\n${name}\n${from}`,
  )}`;

/**
 * Sends through Web3Forms when an access key is configured. Without one it
 * opens a pre-filled email draft and says so.
 */
export default function ContactForm({
  formKey = web3formsKey,
  openDraft = (href) => window.location.assign(href),
}) {
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const sending = status.state === 'sending';

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { botcheck, ...values } = Object.fromEntries(new FormData(form));
    if (botcheck) return; // Only bots fill the hidden field.

    if (!formKey) {
      openDraft(draftUrl(values));
      setStatus({ state: 'success', text: 'Your email app should open with the message filled in. Press send there.' });
      return;
    }

    setStatus({ state: 'sending', text: 'Sending…' });
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: formKey, from_name: 'Portfolio contact form', ...values }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('rejected');
      form.reset();
      setStatus({ state: 'success', text: 'Message sent. Thank you, I will reply by email.' });
    } catch {
      setStatus({ state: 'error', text: `The message was not sent. Please try again, or email ${email}.` });
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      {fields.map((field) => (
        <label key={field.name} className={`field ${field.wide ? 'field--wide' : ''}`}>
          <span>{field.label} <span aria-hidden="true">*</span></span>
          <input name={field.name} type={field.type} autoComplete={field.autoComplete} maxLength={200} required />
        </label>
      ))}
      <label className="field field--wide">
        <span>Message <span aria-hidden="true">*</span></span>
        <textarea name="message" rows={6} maxLength={5000} required />
      </label>
      <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form__footer">
        <button type="submit" className="button button--solid" disabled={sending}>
          {formKey ? 'Send message' : 'Open email draft'}
          <Icon name="arrow" size={16} />
        </button>
        <p className={`form__status form__status--${status.state}`} role="status">{status.text}</p>
      </div>
    </form>
  );
}
