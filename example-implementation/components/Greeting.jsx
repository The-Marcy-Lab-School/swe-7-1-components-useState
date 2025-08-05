export const Greeting = ({ text, fontSize }) => {
  return (
    <div 
      style={{ 
        fontSize: fontSize,
        fontWeight: 'bold',
        marginBottom: '20px',
        color: '#333'
      }}
    >
      {text}
    </div>
  );
}; 