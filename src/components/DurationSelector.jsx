const DurationSelector = ({ selected, onSelect }) => {
  const durations = [1, 3, 5, 15];
  
  return (
    <div className="flex gap-16 justify-center">
      {durations.map((duration) => (
        <button
          key={duration}
          onClick={() => onSelect(duration)}
          className={`
            rounded-full font-bold transition-all duration-500 flex items-center justify-center
            ${selected === duration 
              ? 'scale-110 text-white' 
              : 'scale-100 hover:scale-105 text-white/50 hover:text-white/80'
            }
          `}
          style={{
            background: selected === duration 
              ? 'rgba(255, 255, 255, 0.12)'
              : 'rgba(255, 255, 255, 0.03)',
            boxShadow: selected === duration 
              ? '0 0 15px rgba(255, 255, 255, 0.25), inset 0 0 10px rgba(255, 255, 255, 0.1)' 
              : 'none',
            backdropFilter: 'blur(8px)',
            border: selected === duration 
              ? '1px solid rgba(255, 255, 255, 0.2)' 
              : '1px solid rgba(255, 255, 255, 0.08)',
            width: '68px',
            height: '68px',
            minWidth: '68px',
            minHeight: '68px',
            fontSize: '28px'
          }}
        >
          {duration}
        </button>
      ))}
    </div>
  );
};

export default DurationSelector;