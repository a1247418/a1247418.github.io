
import { Github, Linkedin, Mail } from 'lucide-react';

const ContactSection = () => {
  const links = [
    {
      name: 'Email',
      // Assembled at runtime so the address never appears verbatim in the page source
      url: `mailto:${['l.linhardt', 'tu-berlin.de'].join('@')}`,
      icon: Mail,
      display: 'l.linhardt(∂)tu-berlin.de'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/a1247418',
      icon: Github,
      display: 'GitHub'
    },
    {
      name: 'Google Scholar',
      url: 'https://scholar.google.com/citations?user=579iMjgAAAAJ',
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.242 13.769L0.5 9.5 12 1l11.5 8.5-4.742 4.269C17.548 12.53 14.978 11.5 12 11.5c-2.977 0-5.548 1.03-6.758 2.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/>
        </svg>
      ),
      display: 'Scholar'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/lorenz-linhardt/',
      icon: Linkedin,
      display: 'LinkedIn'
    },
    {
      name: 'Bluesky',
      url: 'https://bsky.app/profile/lorenzlinhardt.bsky.social',
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>
        </svg>
      ),
      display: 'Bluesky'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-warmBrown/20">
      <div className="flex flex-wrap justify-center sm:justify-center gap-4 sm:gap-6 text-sm">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.url}
            {...(link.url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
            className="flex items-center space-x-1.5 text-warmBrown/90 hover:text-warmBrown-900 transition-colors"
          >
            <link.icon className="w-4 h-4" />
            <span>{link.display}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ContactSection;
