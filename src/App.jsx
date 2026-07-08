import React, { useState, useRef, useEffect } from 'react';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const handleOpen = () => {
    setIsOpened(true);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.play().catch(err => {
        console.log('Audio autoplay blocked by browser, user interaction required:', err);
      });
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(err => console.log(err));
      setIsPlaying(true);
    }
  };

  const handleMapClick = () => {
    window.open('https://maps.app.goo.gl/kPnT1m9kKq8J27Z17', '_blank');
  };

  // Add touch listener to bypass mobile autoplay blocks
  useEffect(() => {
    const handleTouch = () => {
      if (isOpened && isPlaying && audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
      }
    };
    document.addEventListener('touchstart', handleTouch, { once: true });
    return () => document.removeEventListener('touchstart', handleTouch);
  }, [isOpened, isPlaying]);

  return (
    <div className="invite-viewport-container">
      {/* Self-contained CSS Styles for Motion-Graphic Redesign */}
      <style>{`
        .invite-viewport-container {
          width: 100vw;
          height: 100vh;
          position: relative;
          overflow: hidden;
          background: #3d0208;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* Constrain viewports on large desktop screens to maintain clean mobile mockup look */
        .invite-frame {
          position: relative;
          width: 100%;
          height: 100%;
          max-width: 480px; /* Perfect standard smartphone width constraint */
          max-height: 100%;
          overflow: hidden;
          box-shadow: 0 0 100px rgba(0,0,0,0.8);
          background: #250205;
        }

        /* Floating Pearl Flowers */
        .pearl-flower-decor {
          position: absolute;
          width: 130px;
          height: 130px;
          background-image: url('/images/pearl_flower.jpg');
          background-size: cover;
          background-repeat: no-repeat;
          border-radius: 50%;
          opacity: 0.9;
          filter: drop-shadow(0 6px 12px rgba(0,0,0,0.4));
          pointer-events: none;
          z-index: 15;
        }
        .flower-tl { top: -25px; left: -25px; animation: float1 8s ease-in-out infinite; }
        .flower-tr { top: -25px; right: -25px; transform: scaleX(-1); animation: float2 9s ease-in-out infinite; }
        .flower-bl { bottom: -25px; left: -25px; transform: scaleY(-1); animation: float2 9s ease-in-out infinite; }
        .flower-br { bottom: -25px; right: -25px; transform: scale(-1); animation: float1 8s ease-in-out infinite; }

        @keyframes float1 {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(-10px) rotate(6deg) scale(1.02); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
          50% { transform: translateY(10px) rotate(-6deg) scale(1.02); }
        }

        /* 1. Closed Envelope Cover Layer */
        .envelope-cover-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('/images/red_lace_envelope.jpg');
          background-size: cover;
          background-position: center;
          z-index: 10;
          cursor: pointer;
          transition: transform 1.4s cubic-bezier(0.19, 1, 0.22, 1), opacity 1.4s cubic-bezier(0.19, 1, 0.22, 1);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .envelope-cover-layer.fade-zoom-out {
          transform: scale(1.18);
          opacity: 0;
          pointer-events: none;
        }

        /* 2. Opened Invitation Card Layer */
        .invitation-card-layer {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('/images/opened_envelope_raw.jpg');
          background-size: cover;
          background-position: center;
          z-index: 5;
          transition: transform 1.4s cubic-bezier(0.19, 1, 0.22, 1), opacity 1.4s cubic-bezier(0.19, 1, 0.22, 1);
          transform: scale(0.92);
          opacity: 0;
          pointer-events: none; /* Block interaction until opened */
        }

        .invitation-card-layer.fade-zoom-in {
          transform: scale(1);
          opacity: 1;
          pointer-events: auto;
        }

        /* Ivory doily paper overlay masking printed text */
        .doily-paper-mask {
          position: absolute;
          top: 15.5%;
          left: 21%;
          width: 58%;
          height: 55%;
          background-color: #FAF8F5; /* Matches paper background of doily card */
          z-index: 6;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 10px;
        }

        /* Editable Calligraphy Text Layout */
        .doily-invitation-text {
          width: 100%;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: #3e3224; /* Warm charcoal text */
        }

        .text-bismillah {
          font-family: 'Ovo', serif;
          font-size: 0.85rem;
          color: #aa853c; /* Gold color */
          margin-bottom: 12px;
          font-weight: bold;
        }

        .text-together {
          font-family: 'Ovo', serif;
          font-size: 0.65rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #8c7355;
          margin-bottom: 12px;
        }

        .text-names {
          font-family: 'Great Vibes', cursive;
          font-size: 2.5rem;
          color: #590612; /* Rich velvet red names */
          line-height: 1.1;
          margin: 0;
        }

        .text-ampersand {
          font-family: 'Beau Rivage', cursive;
          font-size: 1.8rem;
          color: #d4af37; /* Gold ampersand */
          margin: 2px 0;
          line-height: 1;
        }

        .text-invite-body {
          font-family: 'Ovo', serif;
          font-size: 0.65rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #8c7355;
          margin: 12px 0;
          line-height: 1.4;
          max-width: 90%;
        }

        .text-divider {
          width: 60px;
          height: 1px;
          background: rgba(170, 133, 60, 0.3);
          margin: 5px 0;
        }

        .text-date {
          font-family: 'Ovo', serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: #3e3224;
          text-transform: uppercase;
          margin: 8px 0;
        }

        .text-venue {
          font-family: 'Ovo', serif;
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          color: #8c7355;
          text-transform: uppercase;
          font-weight: 600;
          line-height: 1.4;
        }

        .text-bottom {
          font-family: 'Ovo', serif;
          font-size: 0.58rem;
          letter-spacing: 0.08em;
          color: #8c7355;
          margin-top: 14px;
          max-width: 95%;
          line-height: 1.3;
        }

        /* Interactive RSVP Venue Button */
        .btn-card-rsvp {
          background: linear-gradient(135deg, #aa853c 0%, #d4af37 100%);
          color: #ffffff;
          border: none;
          padding: 8px 16px;
          font-size: 0.65rem;
          font-weight: bold;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          border-radius: 4px;
          cursor: pointer;
          margin-top: 15px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
          transition: all 0.3s ease;
          display: inline-block;
          z-index: 30;
        }

        .btn-card-rsvp:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(212,175,55,0.3);
        }

        /* Music Controls Floating Button */
        .audio-control-card {
          position: absolute;
          bottom: 25px;
          right: 25px;
          width: 54px;
          height: 54px;
          background: #747b54;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 100;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(234, 224, 213, 0.4);
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          opacity: 0;
          transform: scale(0.8);
        }

        .invitation-card-layer.fade-zoom-in .audio-control-card {
          animation: audioButtonEntrance 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) 2.4s forwards;
        }

        @keyframes audioButtonEntrance {
          to { opacity: 1; transform: scale(1); }
        }

        .audio-control-card:hover {
          transform: scale(1.1);
          background: #848b64;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5);
        }
        .audio-icon-card {
          width: 24px;
          height: 24px;
          fill: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Cascading Text Fade-in and Slide-up Animations */
        .animate-line {
          opacity: 0;
          transform: translateY(12px);
        }

        .invitation-card-layer.fade-zoom-in .animate-line {
          animation: slideInText 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards;
        }

        @keyframes slideInText {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-1 { animation-delay: 0.3s; }
        .line-2 { animation-delay: 0.6s; }
        .line-3 { animation-delay: 0.9s; }
        .line-4 { animation-delay: 1.2s; }
        .line-5 { animation-delay: 1.5s; }
        .line-6 { animation-delay: 1.8s; }
        .line-7 { animation-delay: 2.1s; }
      `}</style>

      {/* Hidden Audio Element */}
      <audio id="invitation-audio" ref={audioRef} loop preload="auto">
        <source src="/media/music.mp3" type="audio/mp3" />
        Your browser does not support the audio element.
      </audio>

      {/* Smartphone Device Wrapper Frame */}
      <div className="invite-frame">
        
        {/* Floating Pearl Flowers in the device corner layers */}
        <div className="pearl-flower-decor flower-tl"></div>
        <div className="pearl-flower-decor flower-tr"></div>
        <div className="pearl-flower-decor flower-bl"></div>
        <div className="pearl-flower-decor flower-br"></div>

        {/* 1. Closed Envelope Cover Layer */}
        <div 
          className={`envelope-cover-layer ${isOpened ? 'fade-zoom-out' : ''}`}
          onClick={handleOpen}
          role="button"
          aria-label="Open wedding invitation"
        ></div>

        {/* 2. Opened Invitation Card Layer */}
        <div className={`invitation-card-layer ${isOpened ? 'fade-zoom-in' : ''}`}>
          
          {/* Music Controls Floating Button inside the card layer */}
          <div className="audio-control-card" onClick={togglePlay} aria-label="Toggle background music">
            <div className="audio-icon-card">
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <rect x="6" y="5" width="4" height="14" rx="1" fill="white"></rect>
                  <rect x="14" y="5" width="4" height="14" rx="1" fill="white"></rect>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                  <polygon points="6,3 20,12 6,21" fill="white"></polygon>
                </svg>
              )}
            </div>
          </div>

          {/* Ivory paper mask overlay covering original static image text */}
          <div className="doily-paper-mask">
            <div className="doily-invitation-text">
              
              <span className="text-bismillah animate-line line-1">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
              
              <span className="text-together animate-line line-2">TOGETHER WITH THEIR FAMILIES,</span>
              
              <h1 className="text-names animate-line line-3">Amira</h1>
              <div className="text-ampersand animate-line line-3">&</div>
              <h1 className="text-names animate-line line-3">Yusuf</h1>
              
              <span className="text-invite-body animate-line line-4">
                INVITE YOU TO JOIN OUR<br />HAPPILY EVER AFTER
              </span>

              <div className="text-divider animate-line line-5"></div>
              <span className="text-date animate-line line-5">SAMEDI, 20 MAI 2027</span>
              <div className="text-divider animate-line line-5"></div>

              <span className="text-venue animate-line line-6">
                BELDI COUNTRY CLUB<br />MARRAKECH, MAROC
              </span>

              <span className="text-bottom animate-line line-7">
                WE WOULD BE HONOURED TO SHARE THIS SPECIAL DAY WITH YOU.
              </span>

              <button className="btn-card-rsvp animate-line line-7" onClick={handleMapClick}>
                View Map & Venue
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;
