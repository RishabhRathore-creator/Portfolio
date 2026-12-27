export default function Icon({ name, size = 20 }) {
  const sharedProps = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  };

  if (name === 'linkedin') {
    return (
      <svg {...sharedProps} fill="currentColor" stroke="none">
        <path d="M5.2 8.4H1.8V22h3.4V8.4ZM3.5 2A2.1 2.1 0 1 0 3.5 6.2 2.1 2.1 0 0 0 3.5 2ZM22.2 14.2c0-4.1-2.2-6-5.1-6-2.4 0-3.4 1.3-4 2.2V8.4H9.7V22h3.4v-6.7c0-1.8.3-3.5 2.5-3.5 2.1 0 2.2 2 2.2 3.6V22h3.4l1-7.8Z" />
      </svg>
    );
  }

  if (name === 'github') {
    return (
      <svg {...sharedProps} fill="currentColor" stroke="none">
        <path d="M12 1.6a10.7 10.7 0 0 0-3.4 20.8c.5.1.7-.2.7-.5v-2c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.3-.3-4.7-1.2-4.7-5.1 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.4 4.8-4.7 5.1.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10.7 10.7 0 0 0 12 1.6Z" />
      </svg>
    );
  }

  if (name === 'mail') {
    return (
      <svg {...sharedProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (name === 'phone') {
    return (
      <svg {...sharedProps}>
        <path d="M8.1 3.8 6.4 2.8a2 2 0 0 0-2.7.7L2.6 5.2c-.7 1.2-.5 2.8.4 4.5a23 23 0 0 0 11.3 11.3c1.7.9 3.3 1.1 4.5.4l1.7-1.1a2 2 0 0 0 .7-2.7l-1-1.7a2 2 0 0 0-2.5-.8l-1.8.8a16 16 0 0 1-6.2-6.2l.8-1.8a2 2 0 0 0-.8-2.5Z" />
      </svg>
    );
  }

  if (name === 'document') {
    return (
      <svg {...sharedProps}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </svg>
    );
  }

  return (
    <svg {...sharedProps}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
