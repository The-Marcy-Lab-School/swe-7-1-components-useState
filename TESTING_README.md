# Multilingual Lab - Testing Suite

This testing suite is designed to help verify that your Multilingual Lab implementation meets all the requirements from the tech checklist.

## 📋 What This Testing Suite Does

The testing suite includes:

1. **Unit Tests** (`__tests__/App.test.jsx`) - Tests with mocked components
2. **Integration Tests** (`__tests__/integration.test.jsx`) - Tests actual functionality
3. **Code Analysis** (`test-runner.js`) - Analyzes your code structure and patterns
4. **Automated Checklist** - Checks all 12 required tasks and 2 bonus tasks

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Code Analysis

```bash
node test-runner.js
```

This will analyze your project structure and code to check:
- ✅ Vite project setup
- ✅ Component structure and naming
- ✅ React patterns usage
- ✅ CSS styling presence

### 3. Run the Integration Tests

```bash
npm test
```

This will run tests that verify:
- ✅ Greeting functionality
- ✅ Language translation
- ✅ Font size changes
- ✅ Component interactions

### 4. Run Tests with Coverage

```bash
npm run test:coverage
```

## 📊 Understanding Your Results

### Code Analysis Report

The `test-runner.js` provides a detailed report showing:

```
📊 TECH CHECKLIST ANALYSIS REPORT
==================================================

FUNCTIONALITY:
✅ Greeting in English by default
✅ Five language buttons
✅ Spanish, Haitian Creole, and Portuguese buttons
✅ Language translation on click
✅ Two font size buttons
✅ Font size changes on click

REACT FUNDAMENTALS:
✅ PascalCase component names
✅ Props destructuring in child components
✅ useState for state management

MISCELLANEOUS:
✅ Vite project setup
✅ Three separate components
✅ No vanilla DOM methods used

BONUS:
✅ Components directory structure
✅ Extra CSS styling

==================================================
📈 OVERALL SCORE: 14/14 (100%)
🎉 CONGRATULATIONS! You meet the minimum requirement of 75%!
```

### Test Results

The integration tests will show:
- ✅ All functionality tests passing
- ✅ React fundamentals working correctly
- ✅ User experience features working

## 🎯 Tech Checklist Requirements

### Functionality (6 requirements)
- [ ] Your app should render as a greeting (perhaps, "Good Morning") in English
- [ ] Beneath this greeting, there should be five buttons
- [ ] Each button should correspond to a different language
- [ ] When a language button is clicked, the greeting above should be translated
- [ ] Above your greeting, there should be two buttons to change the font size
- [ ] When the buttons are clicked, the greeting size should grow or shrink accordingly

### React Fundamentals (3 requirements)
- [ ] Component names use PascalCase
- [ ] Props are extracted in child components using destructuring
- [ ] `useState` is used to manage state

### Miscellaneous (3 requirements)
- [ ] Used Vite to create the project
- [ ] Three separate components (SizeButtons, Greeting, LanguageButtons)
- [ ] No vanilla DOM JS methods used

### Bonus (2 requirements)
- [ ] Components directory structure with separate files
- [ ] Extra CSS styling

## 🔧 Troubleshooting

### Tests Not Running?

1. **Check your project structure:**
   ```
   your-project/
   ├── src/
   │   ├── App.jsx
   │   └── components/
   │       ├── SizeButtons.jsx
   │       ├── Greeting.jsx
   │       └── LanguageButtons.jsx
   ├── package.json
   └── __tests__/
   ```

2. **Ensure dependencies are installed:**
   ```bash
   npm install
   ```

3. **Check your App.jsx export:**
   ```jsx
   export const App = () => {
     // Your component code
   }
   ```

### Common Issues

1. **"Cannot find module" errors:**
   - Make sure your component files exist in the expected locations
   - Check that your imports match your file names exactly

2. **Tests failing for functionality:**
   - Ensure your buttons have the expected text content
   - Verify your greeting text matches the expected patterns
   - Check that your event handlers are working correctly

3. **Code analysis showing missing requirements:**
   - Review your component naming (should be PascalCase)
   - Check that you're using `useState` for state management
   - Ensure you're not using vanilla DOM methods

## 📝 Example Implementation

Here's what a passing implementation might look like:

```jsx
// src/App.jsx
import { useState } from 'react';
import { SizeButtons } from './components/SizeButtons';
import { Greeting } from './components/Greeting';
import { LanguageButtons } from './components/LanguageButtons';

export const App = () => {
  const [language, setLanguage] = useState('English');
  const [fontSize, setFontSize] = useState(16);

  const greetings = {
    English: 'Good Morning',
    Spanish: 'Buenos Días',
    'Haitian Creole': 'Bonjou',
    Portuguese: 'Bom Dia',
    French: 'Bonjour'
  };

  const increaseSize = () => setFontSize(prev => prev + 2);
  const decreaseSize = () => setFontSize(prev => prev - 2);

  return (
    <div>
      <SizeButtons onIncrease={increaseSize} onDecrease={decreaseSize} />
      <Greeting text={greetings[language]} fontSize={`${fontSize}px`} />
      <LanguageButtons onLanguageChange={setLanguage} />
    </div>
  );
};
```

## 🎉 Success Criteria

You've successfully completed the assignment when:

1. **Code Analysis shows 75%+ requirements met**
2. **All integration tests pass**
3. **Your app works as shown in the demo GIF**
4. **You can explain how your components work together**

## 📞 Need Help?

If you're stuck:
1. Run the code analysis to see what's missing
2. Check the test error messages for specific issues
3. Review the example implementation above
4. Ask your instructor or classmates for help

Good luck! 🚀 