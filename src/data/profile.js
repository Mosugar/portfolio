// Contact details and photo, used by every section that shows them
import { Linkedin, Mail } from 'lucide-react';
import GithubIcon from '../components/GithubIcon';

export const EMAIL = 'mohamedsekkar1110@gmail.com';

export const AVATAR_URL = 'https://res.cloudinary.com/dylpck2et/image/upload/v1752367825/sugar_copy_2_tdpniz.jpg';

// sub: the short address shown under the name in the contact links
export const socialLinks = [
  { href: 'https://github.com/Mosugar', label: 'GitHub', sub: 'github.com/Mosugar', icon: GithubIcon },
  { href: 'https://www.linkedin.com/in/mohamedsekkar/', label: 'LinkedIn', sub: 'in/mohamedsekkar', icon: Linkedin },
  { href: `mailto:${EMAIL}`, label: 'Email', sub: EMAIL, icon: Mail },
];
