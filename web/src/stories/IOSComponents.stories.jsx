import React, { useState } from 'react';
import { expect } from 'storybook/test';
import {
  IOSButton,
  IOSCard,
  IOSSection,
  IOSList,
  IOSListRow,
  AppleSelect,
  AppleDatePicker,
  IOSSwitch,
  IOSBadge,
  IOSAvatar,
  IOSLoading,
  IOSSkeleton,
  IOSEmptyState,
  IOSSegmentedControl
} from '../App';

const meta = {
  title: 'iOS Component System',
  tags: ['ai-generated'],
  parameters: {
    layout: 'padded',
    backgrounds: { default: 'iOS Dark' },
  },
};

export default meta;

// Shared container — constrains width to iPhone 14 Pro (390px)
const StoryWrap = ({ children, style = {} }) => (
  React.createElement('div', { style: { maxWidth: 390, margin: '0 auto', ...style } }, children)
);

export const Buttons = () =>
  React.createElement(StoryWrap, null,
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
      React.createElement(IOSButton, { variant: 'primary' }, 'Primary Action'),
      React.createElement(IOSButton, { variant: 'secondary' }, 'Secondary Action'),
      React.createElement(IOSButton, { variant: 'success' }, 'Hadir / Success'),
      React.createElement(IOSButton, { variant: 'danger' }, 'Alpha / Danger'),
      React.createElement(IOSButton, { variant: 'warning' }, 'Izin / Warning'),
      React.createElement(IOSButton, { variant: 'disabled', disabled: true }, 'Disabled'),
      React.createElement(IOSButton, { variant: 'primary', loading: true }, 'Loading...')
    )
  );

export const Badges = () =>
  React.createElement(StoryWrap, null,
    React.createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
      React.createElement(IOSBadge, { status: 'HADIR' }),
      React.createElement(IOSBadge, { status: 'ALPHA' }),
      React.createElement(IOSBadge, { status: 'IZIN' }),
      React.createElement(IOSBadge, { status: 'SAKIT' }),
      React.createElement(IOSBadge, { status: 'LIBUR' }),
      React.createElement(IOSBadge, { status: 'BELUM' })
    )
  );

export const Switches = () => {
  const [c1, setC1] = useState(true);
  const [c2, setC2] = useState(false);
  return React.createElement(StoryWrap, null,
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
        React.createElement('span', { style: { fontSize: 15 } }, 'Switch Active:'),
        React.createElement(IOSSwitch, { checked: c1, onChange: () => setC1(!c1), ariaLabel: 'Active' })
      ),
      React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
        React.createElement('span', { style: { fontSize: 15 } }, 'Switch Inactive:'),
        React.createElement(IOSSwitch, { checked: c2, onChange: () => setC2(!c2), ariaLabel: 'Inactive' })
      )
    )
  );
};

export const SegmentedControls = () => {
  const [val, setVal] = useState('1');
  return React.createElement(StoryWrap, null,
    React.createElement(IOSSegmentedControl, {
      segments: [{ value: '1', label: 'Jam 1' }, { value: '2', label: 'Jam 2' }, { value: '3', label: 'Jam 3' }],
      selectedValue: val,
      onChange: setVal,
    })
  );
};

export const SettingsList = () =>
  React.createElement(StoryWrap, null,
    React.createElement(IOSSection, { title: 'PENGATURAN KELAS', footer: 'Hak akses ditentukan secara otomatis.' },
      React.createElement(IOSList, null,
        React.createElement(IOSListRow, { interactive: true, rightContent: React.createElement(IOSBadge, { status: 'HADIR' }) }, 'Ust. Muhammad Syarif'),
        React.createElement(IOSListRow, { interactive: true, rightContent: React.createElement(IOSBadge, { status: 'BELUM' }), chevron: true }, 'Ust. Muhammad Wasil'),
        React.createElement(IOSListRow, { rightContent: React.createElement(IOSSwitch, { checked: true, onChange: () => {} }) }, 'Segarkan Otomatis')
      )
    )
  );

export const Pickers = () => {
  const [date, setDate] = useState('2026-07-14');
  const [sel, setSel] = useState('hadir');
  return React.createElement(StoryWrap, null,
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 20 } },
      React.createElement('div', null,
        React.createElement('label', { style: { display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--label-secondary)' } }, 'Apple Date Picker:'),
        React.createElement(AppleDatePicker, { value: date, onChange: (e) => setDate(e.target.value) })
      ),
      React.createElement('div', null,
        React.createElement('label', { style: { display: 'block', marginBottom: 8, fontSize: 13, color: 'var(--label-secondary)' } }, 'Apple Select:'),
        React.createElement(AppleSelect, {
          value: sel, onChange: setSel,
          options: [{ value: 'hadir', label: 'HADIR' }, { value: 'izin', label: 'IZIN' }, { value: 'sakit', label: 'SAKIT' }]
        })
      )
    )
  );
};

export const LoadingStateAndSkeleton = () =>
  React.createElement(StoryWrap, null,
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      React.createElement(IOSCard, null,
        React.createElement('div', { style: { display: 'flex', gap: 12, alignItems: 'center' } },
          React.createElement(IOSAvatar, { name: 'A B' }),
          React.createElement('div', { style: { flex: 1 } },
            React.createElement(IOSSkeleton, { height: '16px', width: '70%', style: { marginBottom: 8 } }),
            React.createElement(IOSSkeleton, { height: '12px', width: '40%' })
          )
        )
      ),
      React.createElement('div', { style: { display: 'flex', justifyContent: 'center', padding: 10 } },
        React.createElement(IOSLoading, null)
      )
    )
  );

export const EmptyStates = () =>
  React.createElement(StoryWrap, null,
    React.createElement(IOSEmptyState, {
      icon: 'ℹ️',
      title: 'Belum Ada Jadwal',
      description: 'Tidak ada kelas KBM aktif yang terdaftar untuk hari ini.',
      action: React.createElement(IOSButton, { variant: 'primary' }, 'Muat Ulang')
    })
  );
