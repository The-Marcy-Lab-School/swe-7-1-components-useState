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
  const decreaseSize = () => setFontSize(prev => Math.max(12, prev - 2));

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <SizeButtons onIncrease={increaseSize} onDecrease={decreaseSize} />
      <Greeting text={greetings[language]} fontSize={`${fontSize}px`} />
      <LanguageButtons onLanguageChange={setLanguage} />
    </div>
  );
}; 