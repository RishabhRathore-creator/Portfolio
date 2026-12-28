import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

export const portfolioTheme = defineTheme({
  name: 'portfolio',
  extends: neutralTheme,
  typography: {
    body: {
      family: 'Inter',
      fallbacks:
        'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    },
    heading: {
      family: 'Inter',
      fallbacks:
        'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    },
    code: {
      family: 'SFMono-Regular',
      fallbacks: 'Consolas, "Liberation Mono", monospace'
    }
  },
  tokens: {
    '--color-background-body': '#212121',
    '--color-background-surface': '#323232',
    '--color-background-card': '#323232',
    '--color-background-popover': '#323232',
    '--color-background-muted': '#323232',
    '--color-accent': '#14FFEC',
    '--color-accent-muted': 'rgba(20, 255, 236, 0.35)',
    '--color-text-primary': '#F3F4F6',
    '--color-text-secondary': '#A1A1AA',
    '--color-text-disabled': '#A1A1AA',
    '--color-text-accent': '#14FFEC',
    '--color-icon-accent': '#14FFEC',
    '--color-icon-primary': '#F3F4F6',
    '--color-icon-secondary': '#A1A1AA',
    '--color-on-accent': '#212121',
    '--color-border': 'rgba(255, 255, 255, 0.08)',
    '--color-border-emphasized': '#0D7377',
    '--color-border-control': 'rgba(255, 255, 255, 0.08)',
    '--color-background-teal': 'rgba(13, 115, 119, 0.25)',
    '--color-border-teal': '#0D7377',
    '--color-icon-teal': '#14FFEC',
    '--color-text-teal': '#14FFEC'
  },
  components: {
    button: {
      base: {
        borderRadius: 'var(--radius-sm)',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.92rem',
        fontWeight: '600',
        gap: 'var(--spacing-2)',
        paddingBlock: 'var(--spacing-3)',
        paddingInline: 'var(--spacing-4)'
      },
      'variant:primary': {
        backgroundColor: 'var(--accent-primary)',
        color: 'var(--bg-primary)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--accent-primary)'
      },
      'variant:secondary': {
        backgroundColor: 'transparent',
        color: 'var(--text-primary)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--accent-secondary)'
      }
    },
    'text-input': {
      base: {
        borderRadius: 'var(--radius-sm)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        paddingBlock: 'var(--spacing-3)',
        paddingInline: 'var(--spacing-4)'
      }
    },
    'text-area': {
      base: {
        borderRadius: 'var(--radius-sm)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        paddingBlock: 'var(--spacing-3)',
        paddingInline: 'var(--spacing-4)'
      }
    },
    'text-area-control': {
      base: {
        borderRadius: 'var(--radius-sm)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)'
      }
    }
  }
});
