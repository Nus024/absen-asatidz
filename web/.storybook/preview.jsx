import React from 'react';
import "../src/index.css";

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'iOS Dark',
      values: [
        { name: 'iOS Dark',  value: '#000000' },
        { name: 'iOS Sheet', value: '#1C1C1E' },
        { name: 'Light',     value: '#FFFFFF' },
      ],
    },
    layout: 'padded',
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo"
    }
  },

  // Global decorator: wraps every story in a clean, constrained iOS dark container.
  // This prevents CSS custom property / layout bleed into the Storybook chrome.
  decorators: [
    (Story) => (
      <div
        style={{
          background: '#000000',
          minHeight: '100vh',
          padding: '24px 16px',
          fontFamily: '"SF Pro Text", "Inter", -apple-system, system-ui, sans-serif',
          color: '#FFFFFF',
          WebkitFontSmoothing: 'antialiased',
          overflowX: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;