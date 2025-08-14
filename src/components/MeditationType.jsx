const MeditationType = ({ selected, onSelect }) => {
  const types = [
    { id: 'silence', icon: '🤫' },
    { id: 'breath', icon: '🌬️' },
    { id: 'body', icon: '🧘' },
    { id: 'gratitude', icon: '💜' }
  ];
  
  return (
    <div className="flex gap-24 justify-center">
      {types.map((type) => (
        <button
          key={type.id}
          onClick={() => onSelect(type.id)}
          className={`
            w-18 h-18 rounded-full transition-all duration-500 flex items-center justify-center
            ${selected === type.id 
              ? 'scale-110 shadow-lg backdrop-blur-md' 
              : 'scale-100 hover:scale-105 opacity-60 hover:opacity-100'
            }
          `}
          style={{
            background: selected === type.id 
              ? 'rgba(255, 255, 255, 0.15)'
              : 'rgba(255, 255, 255, 0.05)',
            boxShadow: selected === type.id 
              ? '0 0 20px rgba(255, 255, 255, 0.3)' 
              : 'none',
            backdropFilter: 'blur(10px)',
            border: selected === type.id 
              ? '1px solid rgba(255, 255, 255, 0.2)' 
              : '1px solid rgba(255, 255, 255, 0.1)',
            width: '72px',
            height: '72px',
            minWidth: '72px',
            minHeight: '72px'
          }}
        >
          <span style={{ fontSize: '40px' }}>{type.icon}</span>
        </button>
      ))}
    </div>
  );
};

export default MeditationType;