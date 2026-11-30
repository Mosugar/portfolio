// Contact details and photo, used by every section that shows them
import { Linkedin, Mail } from 'lucide-react';
import GithubIcon from '../components/GithubIcon';

export const EMAIL = 'mohamedsekkar1110@gmail.com';

// Resized by Cloudinary (900 px, WebP/AVIF when supported): sharp on retina at 340 px wide, ~40 KB instead of ~1 MB
// CV served from public/, saved under a readable name when downloaded
export const RESUME_URL = '/mohamed-sekkar-cv-resume.pdf';
export const RESUME_FILENAME = 'Mohamed-Sekkar-CV.pdf';

export const AVATAR_URL = 'https://res.cloudinary.com/dylpck2et/image/upload/f_auto,q_auto,w_900/v1752367825/sugar_copy_2_tdpniz.jpg';

// sub: the short address shown under the name in the contact links
export const socialLinks = [
  { href: 'https://github.com/Mosugar', label: 'GitHub', sub: 'github.com/Mosugar', icon: GithubIcon },
  { href: 'https://www.linkedin.com/in/mohamedsekkar/', label: 'LinkedIn', sub: 'in/mohamedsekkar', icon: Linkedin },
  { href: `mailto:${EMAIL}`, label: 'Email', sub: EMAIL, icon: Mail },
];
