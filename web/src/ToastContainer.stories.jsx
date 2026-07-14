import React from 'react';
import { expect } from 'storybook/test';
import ToastContainer from './ToastContainer';

const meta = {
  component: ToastContainer,
  tags: ['ai-generated'],
};

export default meta;

const mockOnRemove = (id) => console.log('Remove toast:', id);

export const Default = {
  args: {
    toasts: [
      {
        id: '1',
        message: 'Informasi penting: Sistem berjalan lancar',
        type: 'info',
        exiting: false,
      },
    ],
    onRemove: mockOnRemove,
  },
  play: async ({ canvasElement }) => {
    const toast = canvasElement.querySelector('.toast');
    await expect(toast).not.toBeNull();
    await expect(toast.textContent).toContain('Informasi penting: Sistem berjalan lancar');
  },
};

export const Success = {
  args: {
    toasts: [
      {
        id: '2',
        message: 'Absensi berhasil disimpan!',
        type: 'success',
        exiting: false,
      },
    ],
    onRemove: mockOnRemove,
  },
};

export const Warning = {
  args: {
    toasts: [
      {
        id: '3',
        message: 'Koneksi internet lambat',
        type: 'warning',
        exiting: false,
      },
    ],
    onRemove: mockOnRemove,
  },
};

export const Error = {
  args: {
    toasts: [
      {
        id: '4',
        message: 'Gagal menyimpan data: Kode 500',
        type: 'error',
        exiting: false,
      },
    ],
    onRemove: mockOnRemove,
  },
};

export const Exiting = {
  args: {
    toasts: [
      {
        id: '5',
        message: 'Toast ini sedang keluar...',
        type: 'info',
        exiting: true,
      },
    ],
    onRemove: mockOnRemove,
  },
};

export const CssCheck = {
  args: {
    toasts: [
      {
        id: '6',
        message: 'Pengecekan style CSS...',
        type: 'success',
        exiting: false,
      },
    ],
    onRemove: mockOnRemove,
  },
  play: async ({ canvasElement }) => {
    const toast = canvasElement.querySelector('.toast');
    await expect(toast).not.toBeNull();
    // Verify computed text color is white, confirming index.css is loaded successfully in Storybook preview
    await expect(getComputedStyle(toast).color).toBe('rgb(255, 255, 255)');
  },
};
