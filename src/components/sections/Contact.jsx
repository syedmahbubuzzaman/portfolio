import { useState } from 'react';
import { profile } from '../../data/profile';
import { email, mailto, social } from '../../data/social';
import ContactForm from '../contact/ContactForm';
import Icon from '../ui/Icon';
import { ExternalLink } from '../ui/Links';
import Section from '../ui/Section';

function Detail({ icon, label, children }) {
  return (
    <li className="detail">
      <span className="detail__icon">
        <Icon name={icon} size={20} />
      </span>
      <span className="detail__text">
        <span className="meta">{label}</span>
        {children}
      </span>
    </li>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied('Address copied.');
    } catch {
      setCopied('Copy did not work here. Select the address instead.');
    }
  };

  return (
    <Section
      id="contact"
      label="Contact"
      title="Get In Touch"
      note="I am open to software engineering roles. If you have an opportunity, a project or a question about my work, send me a message."
    >
      <div className="contact" data-reveal>
        <div>
          <h3 className="contact__heading">Contact information</h3>
          <ul className="details">
            <Detail icon="mail" label="Email">
              <a href={mailto}>{email}</a>
              <button type="button" className="copy js-only" onClick={copy}>
                <Icon name="copy" size={14} />
                Copy address
              </button>
              <span className="meta" role="status">{copied}</span>
            </Detail>
            <Detail icon="pin" label="Location">
              <span>{profile.location}</span>
            </Detail>
            {social.map((item) => (
              <Detail key={item.id} icon={item.id} label={item.label}>
                <ExternalLink href={item.url} className="quiet-link">{item.handle}</ExternalLink>
              </Detail>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="contact__heading">Send me a message</h3>
          <div className="js-only">
            <ContactForm />
          </div>
          <noscript>
            <p>The form needs JavaScript. Please <a href={mailto}>email me</a> instead.</p>
          </noscript>
        </div>
      </div>
    </Section>
  );
}
