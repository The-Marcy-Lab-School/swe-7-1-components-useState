import '@testing-library/jest-dom';

// Mock window.getComputedStyle for font size tests
Object.defineProperty(window, 'getComputedStyle', {
  value: () => ({
    fontSize: '16px',
    getPropertyValue: (prop) => {
      if (prop === 'font-size') return '16px';
      return '';
    }
  })
}); 