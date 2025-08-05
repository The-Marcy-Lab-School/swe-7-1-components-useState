export const LanguageButtons = ({ onLanguageChange }) => {
  const languages = ['Spanish', 'Haitian Creole', 'Portuguese', 'French', 'German'];

  return (
    <div>
      {languages.map((language) => (
        <button
          key={language}
          onClick={() => onLanguageChange(language)}
          style={{
            margin: '5px',
            padding: '8px 16px',
            fontSize: '14px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {language}
        </button>
      ))}
    </div>
  );
}; 