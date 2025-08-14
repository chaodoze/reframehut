const PlayControls = ({ isPlaying, onToggle }) => {
  return (
    <div className="flex justify-center">
      <button
        onClick={onToggle}
        className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 flex-shrink-0 hover:scale-110"
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(15px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: isPlaying 
            ? '0 0 20px rgba(255, 255, 255, 0.2), inset 0 0 10px rgba(255, 255, 255, 0.1)' 
            : '0 0 10px rgba(255, 255, 255, 0.1)',
          minWidth: '64px', 
          minHeight: '64px'
        }}
        aria-label={isPlaying ? 'Stop' : 'Play'}
      >
        {isPlaying ? (
          <svg className="w-5 h-5 text-white/80" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" rx="2" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white/80 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default PlayControls;