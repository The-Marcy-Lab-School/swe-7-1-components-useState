export const SizeButtons = ({ onIncrease, onDecrease }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <button 
        onClick={onIncrease}
        style={{
          marginRight: '10px',
          padding: '8px 16px',
          fontSize: '14px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Increase Size
      </button>
      <button 
        onClick={onDecrease}
        style={{
          padding: '8px 16px',
          fontSize: '14px',
          backgroundColor: '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Decrease Size
      </button>
    </div>
  );
}; 