import { useState, useEffect } from 'react';

const CompletionModal = ({ 
  isOpen, 
  onClose, 
  duration, 
  meditationType,
  onShareToDiscord 
}) => {
  const [userName, setUserName] = useState('');
  const [savedName, setSavedName] = useState('');
  const [isSharing, setIsSharing] = useState(false);
  
  useEffect(() => {
    // Load saved name from localStorage
    const stored = localStorage.getItem('reframehut-discord-name');
    if (stored) {
      setSavedName(stored);
      setUserName(stored);
    }
  }, []);

  useEffect(() => {
    // Auto-focus the input when modal opens
    if (isOpen) {
      const timer = setTimeout(() => {
        const input = document.querySelector('#discord-name-input');
        if (input) {
          input.focus();
          // For mobile devices, we need to trigger the focus differently
          input.click();
        }
      }, 300); // Small delay to ensure modal is rendered
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleNameChange = (e) => {
    setUserName(e.target.value);
  };

  const handleShareToDiscord = async () => {
    if (!userName.trim()) return;
    
    // Save name to localStorage
    localStorage.setItem('reframehut-discord-name', userName.trim());
    setSavedName(userName.trim());
    
    setIsSharing(true);
    try {
      await onShareToDiscord({
        userName: userName.trim(),
        duration,
        type: meditationType
      });
    } catch (error) {
      console.error('Error sharing to Discord:', error);
      // You could add error handling UI here
    }
    setIsSharing(false);
  };

  const handleSkip = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 h-screen w-screen bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900 flex items-center justify-center z-50">
      <div className="flex flex-col items-center space-y-8">
        {/* Main completion bubble */}
        <div 
          className="rounded-full flex flex-col items-center justify-center transition-all duration-500"
          style={{
            background: 'rgba(255, 255, 255, 0.15)',
            boxShadow: '0 0 30px rgba(255, 255, 255, 0.3), inset 0 0 20px rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            width: '240px',
            height: '240px'
          }}
        >
          <div className="text-6xl mb-3 animate-pulse">🧘</div>
          <div className="text-white text-lg font-light text-center">
            Session
          </div>
          <div className="text-white text-lg font-light text-center">
            Complete
          </div>
          {savedName && (
            <div className="text-white/60 text-sm font-light text-center mt-2">
              Welcome back, {savedName}
            </div>
          )}
        </div>

        {/* Session info bubble */}
        <div 
          className="rounded-full flex items-center justify-center transition-all duration-500"
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            boxShadow: '0 0 15px rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            width: '180px',
            height: '60px'
          }}
        >
          <span className="text-white/70 text-sm font-light">
            {duration}m {meditationType} meditation
          </span>
        </div>

        {/* Name input bubble */}
        <div 
          className="rounded-full flex items-center justify-center transition-all duration-500 px-6"
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            boxShadow: '0 0 15px rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            width: '280px',
            height: '60px'
          }}
        >
          <input
            id="discord-name-input"
            type="text"
            value={userName}
            onChange={handleNameChange}
            placeholder={savedName ? 'Update your name' : 'What should we call you?'}
            className="w-full bg-transparent text-white placeholder-white/50 text-center focus:outline-none font-light border-0 outline-0"
            style={{
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
              WebkitAppearance: 'none',
              MozAppearance: 'none',
              appearance: 'none'
            }}
            maxLength={50}
            autoFocus
          />
        </div>

        {/* Action buttons */}
        <div className="flex space-x-6">
          {/* Share button */}
          <button
            onClick={handleShareToDiscord}
            disabled={!userName.trim() || isSharing}
            className="rounded-full transition-all duration-500 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
            style={{
              background: userName.trim() && !isSharing 
                ? 'rgba(255, 255, 255, 0.15)'
                : 'rgba(255, 255, 255, 0.05)',
              boxShadow: userName.trim() && !isSharing 
                ? '0 0 20px rgba(255, 255, 255, 0.3)' 
                : 'none',
              backdropFilter: 'blur(10px)',
              border: userName.trim() && !isSharing 
                ? '1px solid rgba(255, 255, 255, 0.2)' 
                : '1px solid rgba(255, 255, 255, 0.1)',
              width: '140px',
              height: '60px'
            }}
          >
            {isSharing ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/70 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-white/80 text-sm font-light">Sharing...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span className="text-lg">📢</span>
                <span className="text-white font-light text-sm">Share</span>
              </div>
            )}
          </button>

          {/* Skip button */}
          <button
            onClick={handleSkip}
            className="rounded-full transition-all duration-500 flex items-center justify-center hover:scale-105"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              width: '100px',
              height: '60px'
            }}
          >
            <span className="text-white/60 font-light text-sm">Skip</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompletionModal;
