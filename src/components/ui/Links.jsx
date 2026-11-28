import { profile } from '../../data/profile';
import { url } from '../../utils/paths';
import Icon from './Icon';

export function ExternalLink({ href, children, className = '', icon = true }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      {icon && <Icon name="arrowUpRight" size={13} />}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export function ResumeLink({ className = '', children = 'Download Resume', icon = true }) {
  return (
    <a className={className} href={url(profile.resumeFile)} download={profile.resumeDownloadName}>
      {children}
      {icon && <Icon name="download" size={15} />}
    </a>
  );
}
