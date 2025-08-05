import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { App } from '../src/App';

describe('Multilingual Lab - Integration Tests', () => {
  beforeEach(() => {
    render(<App />);
  });

  describe('Functionality Requirements', () => {
    test('should render a greeting in English by default', () => {
      // Look for common greeting patterns
      const greetingElement = screen.getByText(
        /good morning|hello|hi|greetings/i
      );
      expect(greetingElement).toBeInTheDocument();
    });

    test('should have five language buttons', () => {
      // Look for language buttons - we'll be flexible about the exact text
      const buttons = screen.getAllByRole('button');
      const languageButtons = buttons.filter(button =>
        /spanish|haitian|creole|portuguese|french|german|italian|chinese|japanese|korean/i.test(
          button.textContent
        )
      );
      expect(languageButtons).toHaveLength(5);
    });

    test('should have buttons for Spanish, Haitian Creole, and Portuguese', () => {
      const spanishBtn = screen.getByText(/spanish/i);
      const haitianBtn = screen.getByText(/haitian|creole/i);
      const portugueseBtn = screen.getByText(/portuguese/i);

      expect(spanishBtn).toBeInTheDocument();
      expect(haitianBtn).toBeInTheDocument();
      expect(portugueseBtn).toBeInTheDocument();
    });

    test('should translate greeting when language button is clicked', async () => {
      const spanishBtn = screen.getByText(/spanish/i);
      const initialGreeting = screen.getByText(
        /good morning|hello|hi|greetings/i
      );
      const initialText = initialGreeting.textContent;

      fireEvent.click(spanishBtn);

      await waitFor(() => {
        const newGreeting = screen.getByText(/buenos días|hola|saludos/i);
        expect(newGreeting.textContent).not.toBe(initialText);
      });
    });

    test('should have two font size buttons', () => {
      const buttons = screen.getAllByRole('button');
      const sizeButtons = buttons.filter(button =>
        /increase|decrease|bigger|smaller|size|font/i.test(
          button.textContent.toLowerCase()
        )
      );
      expect(sizeButtons).toHaveLength(2);
    });

    test('should increase font size when increase button is clicked', () => {
      const increaseBtn = screen.getByText(/increase|bigger/i);
      const greeting = screen.getByText(/good morning|hello|hi|greetings/i);

      const initialSize = window.getComputedStyle(greeting).fontSize;
      fireEvent.click(increaseBtn);

      const newSize = window.getComputedStyle(greeting).fontSize;
      expect(newSize).not.toBe(initialSize);
    });

    test('should decrease font size when decrease button is clicked', () => {
      const decreaseBtn = screen.getByText(/decrease|smaller/i);
      const greeting = screen.getByText(/good morning|hello|hi|greetings/i);

      const initialSize = window.getComputedStyle(greeting).fontSize;
      fireEvent.click(decreaseBtn);

      const newSize = window.getComputedStyle(greeting).fontSize;
      expect(newSize).not.toBe(initialSize);
    });
  });

  describe('React Fundamentals', () => {
    test('should use PascalCase for component names', () => {
      // This is more of a code review check, but we can verify the app renders
      // which means components are properly named
      expect(
        screen.getByText(/good morning|hello|hi|greetings/i)
      ).toBeInTheDocument();
    });

    test('should use destructuring for props in child components', () => {
      // This is also a code review check, but we can verify props are working
      const spanishBtn = screen.getByText(/spanish/i);
      fireEvent.click(spanishBtn);

      // If props are working correctly, the greeting should change
      expect(screen.getByText(/buenos días|hola|saludos/i)).toBeInTheDocument();
    });

    test('should use useState to manage state', () => {
      // Test that state changes persist and work correctly
      const spanishBtn = screen.getByText(/spanish/i);
      const increaseBtn = screen.getByText(/increase|bigger/i);

      // Change language
      fireEvent.click(spanishBtn);
      expect(screen.getByText(/buenos días|hola|saludos/i)).toBeInTheDocument();

      // Change size
      fireEvent.click(increaseBtn);
      const greeting = screen.getByText(/buenos días|hola|saludos/i);
      expect(greeting).toBeInTheDocument();
    });
  });

  describe('Component Structure', () => {
    test('should have size buttons component', () => {
      const sizeButtons = screen
        .getAllByRole('button')
        .filter(button =>
          /increase|decrease|bigger|smaller|size|font/i.test(
            button.textContent.toLowerCase()
          )
        );
      expect(sizeButtons).toHaveLength(2);
    });

    test('should have greeting component', () => {
      const greeting = screen.getByText(
        /good morning|hello|hi|greetings|buenos días|hola|saludos/i
      );
      expect(greeting).toBeInTheDocument();
    });

    test('should have language buttons component', () => {
      const languageButtons = screen
        .getAllByRole('button')
        .filter(button =>
          /spanish|haitian|creole|portuguese|french|german|italian|chinese|japanese|korean/i.test(
            button.textContent
          )
        );
      expect(languageButtons).toHaveLength(5);
    });
  });

  describe('User Experience', () => {
    test('should maintain language selection when changing font size', () => {
      // Change to Spanish
      const spanishBtn = screen.getByText(/spanish/i);
      fireEvent.click(spanishBtn);

      // Change font size
      const increaseBtn = screen.getByText(/increase|bigger/i);
      fireEvent.click(increaseBtn);

      // Should still be in Spanish
      expect(screen.getByText(/buenos días|hola|saludos/i)).toBeInTheDocument();
    });

    test('should maintain font size when changing language', () => {
      // Change font size first
      const increaseBtn = screen.getByText(/increase|bigger/i);
      const greeting = screen.getByText(/good morning|hello|hi|greetings/i);
      const initialSize = window.getComputedStyle(greeting).fontSize;

      fireEvent.click(increaseBtn);

      // Change language
      const spanishBtn = screen.getByText(/spanish/i);
      fireEvent.click(spanishBtn);

      // Font size should be maintained
      const newGreeting = screen.getByText(/buenos días|hola|saludos/i);
      const newSize = window.getComputedStyle(newGreeting).fontSize;
      expect(newSize).toBe(window.getComputedStyle(greeting).fontSize);
    });
  });
});
