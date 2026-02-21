import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { Heart, X, RefreshCcw, Star, Zap, Bell, ListFilter, MessageCircle, User, LayoutGrid, Sparkles, MapPin, GraduationCap, Camera } from 'lucide-react';
import './index.css';

// --- COMPONENTS ---

const TopBar = () => (
  <header className="top-bar" style={{ position: 'relative', zIndex: 100 }}>
    <div className="logo-container">
      <div className="logo-icon">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </div>
      <span className="logo-text">valentýn</span>
    </div>
    <div style={{ display: 'flex', gap: '20px', color: '#ccc' }}>
      <Bell size={24} />
      <ListFilter size={24} />
    </div>
  </header>
);

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => (
  <nav className="bottom-nav">
    <div
      className={`nav-item ${activeTab === 'tinder' ? 'active' : ''}`}
      onClick={() => setActiveTab('tinder')}
    >
      <Heart fill={activeTab === 'tinder' ? 'currentColor' : 'none'} size={26} />
    </div>
    <div
      className={`nav-item ${activeTab === 'gallery' ? 'active' : ''}`}
      onClick={() => setActiveTab('gallery')}
    >
      <LayoutGrid size={26} />
    </div>
    <div
      className={`nav-item ${activeTab === 'game' ? 'active' : ''}`}
      onClick={() => setActiveTab('game')}
    >
      <Sparkles size={26} />
    </div>
    <div
      className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
      onClick={() => setActiveTab('chat')}
    >
      <MessageCircle size={26} />
    </div>
    <div
      className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
      onClick={() => setActiveTab('profile')}
    >
      <User size={26} />
    </div>
  </nav>
);

const GameView = () => {
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<{ id: number; x: number; delay: number }[]>([]);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (!gameStarted) return;
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.slice(-15),
        { id: Date.now(), x: Math.random() * 90 + 5, delay: Math.random() * 0.5 }
      ]);
    }, 800);
    return () => clearInterval(interval);
  }, [gameStarted]);

  const catchHeart = (id: number) => {
    setScore(s => s + 1);
    setHearts(prev => prev.filter(h => h.id !== id));
  };

  return (
    <div className="game-view">
      <div className="game-score">Skóre: {score}</div>
      {!gameStarted ? (
        <div className="game-start-overlay">
          <h3>Chytač srdcí ❤️</h3>
          <p>Chyť co nejvíc padajících srdíček!</p>
          <button className="start-btn" onClick={() => setGameStarted(true)}>Start</button>
        </div>
      ) : (
        <div className="game-area">
          <AnimatePresence>
            {hearts.map(heart => (
              <motion.div
                key={heart.id}
                className="falling-heart"
                style={{ left: `${heart.x}%` }}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 900, opacity: 1 }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 4, ease: "linear", delay: heart.delay }}
                onClick={() => catchHeart(heart.id)}
              >
                <Heart fill="currentColor" size={32} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

const ProfileView = () => {
  const startDate = new Date('2025-08-24');
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return (
    <motion.div
      className="profile-view"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
    >
      <div className="profile-hero">
        <div className="profile-image-large">
          <img src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&auto=format&fit=crop" alt="Profile" />
          <button className="edit-image-btn"><Camera size={18} /></button>
        </div>
        <h2 className="profile-name-large">Petr Vykydal</h2>
        <p className="profile-subtitle">Komik, Kuchař, Manžel, Milenec</p>
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <h3 className="settings-section-title">Discovery Settings</h3>
          <div className="settings-item">
            <span>Location</span>
            <span className="settings-value">My Current Location</span>
          </div>
          <div className="settings-item">
            <span>Distance Preference</span>
            <span className="settings-value">0 km</span>
          </div>
          <div className="settings-item">
            <span>Together for</span>
            <span className="settings-value">{diffDays} days</span>
          </div>
        </div>

        <div className="settings-section">
          <h3 className="settings-section-title">Account Settings</h3>
          <div className="settings-item">
            <span>Email</span>
            <span className="settings-value">petr.vykyda@tvehosrdcesampion.ily</span>
          </div>
          <div className="settings-item">
            <span>Phone Number</span>
            <span className="settings-value">+420 778 027 991</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PoemView = () => (
  <motion.div
    className="poem-view"
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
  >
    <div className="poem-content">
      <Heart className="poem-heart" size={32} />
      <p>V nekonečném moři tváří,</p>
      <p>jen tvoje karta s láskou září.</p>
      <p>Jsi můj swipe, co štěstí mi dal,</p>
      <p>životem chci jít už jen s tebou dál.</p>
      <p className="poem-signature">Tvoje Valentýnka ❤️</p>
    </div>
  </motion.div>
);

const GalleryView = () => {
  const photos = [
    "/img/449fb57d-1c32-42f2-8cb1-ba4d3e8e6b32.jfif",
    "/img/50b97807-c9c3-4b55-97ae-4d52f8d41200.jfif",
    "/img/bf122d4e-27b2-4391-bdb0-14a2e75ace13.jfif",
    "/img/c48b549e-bdf2-466a-9d0f-fcbe56c9ca9f.jfif",
    "/img/c6dc10ba-55bd-4f37-ae2f-214c198f3518.jfif",
    "/img/cb4a6efb-1afa-4b88-8cdc-38ed210beb2b.jfif"
  ];

  return (
    <motion.div
      className="gallery-view"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      <div className="gallery-main-grid">
        {photos.map((src, idx) => (
          <motion.div
            key={idx}
            className="gallery-main-item"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <img src={src} alt={`Gallery ${idx}`} className="gallery-main-image" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const ActionButtons = ({ onSwipeLeft, onSwipeRight, onUndo }: any) => (
  <div className="action-buttons">
    <button onClick={(e) => { e.stopPropagation(); onUndo(); }} className="btn-circle btn-undo"><RefreshCcw size={20} /></button>
    <button onClick={(e) => { e.stopPropagation(); onSwipeLeft(); }} className="btn-circle btn-large btn-no"><X size={36} /></button>
    <button className="btn-circle btn-star"><Star size={20} fill="currentColor" /></button>
    <button onClick={(e) => { e.stopPropagation(); onSwipeRight(); }} className="btn-circle btn-large btn-yes"><Heart size={36} fill="currentColor" /></button>
    <button className="btn-circle btn-bolt"><Zap size={20} fill="currentColor" /></button>
  </div>
);

// --- MAIN APP ---

export default function App() {
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState('tinder');

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };
  const cardRef = useRef(null);

  // Motion values for drag
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-30, 30]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0.5, 0.8, 1, 0.8, 0.5]);

  const handleSwipeLeft = () => {
    if (direction) return;
    setDirection('left');
    setTimeout(() => {
      setIsSuccess(false);
      setShowResult(true);
    }, 300);
  };

  const handleSwipeRight = () => {
    if (direction) return;
    setDirection('right');
    setTimeout(() => {
      setIsSuccess(true);
      setShowResult(true);
    }, 300);
  };

  const reset = () => {
    x.set(0);
    setDirection(null);
    setShowResult(false);
    setIsSuccess(false);
  };

  const handleDragEnd = (_: any, info: any) => {
    const threshold = 100;
    const velocityThreshold = 500;

    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      handleSwipeLeft();
    } else if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      handleSwipeRight();
    }
  };

  return (
    <div className="app-container">
      <TopBar />

      <main className="card-area" style={{ position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait">
          {activeTab === 'gallery' ? (
            <GalleryView key="gallery" />
          ) : activeTab === 'chat' ? (
            <PoemView key="chat" />
          ) : activeTab === 'profile' ? (
            <ProfileView key="profile" />
          ) : activeTab === 'game' ? (
            <GameView key="game" />
          ) : !showResult ? (
            <motion.div
              key="ask"
              ref={cardRef}
              style={{ x, rotate, opacity, cursor: 'grab' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.8}
              onDragEnd={handleDragEnd}
              whileDrag={{ scale: 1.05 }}
              whileTap={{ cursor: 'grabbing' }}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={direction === 'left'
                ? { x: -600, rotate: -45, opacity: 0, scale: 0.5 }
                : direction === 'right'
                  ? { x: 600, rotate: 45, opacity: 0, scale: 0.5 }
                  : { x: 0, rotate: 0, opacity: 1, scale: 1 }
              }
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 200, damping: 25, mass: 0.8 }}
              className="tinder-card"
            >
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop"
                className="card-image"
                alt="Valentine"
                draggable="false"
                style={{ pointerEvents: 'none' }}
              />
              <div className="card-overlay" style={{ pointerEvents: 'none' }} />

              <div className="card-content" style={{ pointerEvents: 'none' }}>
                <div className="badge-active">Active</div>
                <div className="profile-header">
                  <h2 className="profile-name">Petr Vykydal <span className="profile-age"></span></h2>
                  <div className="verified-icon">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                </div>

                <div className="profile-details">
                  <div className="detail-item"><MapPin size={14} /> 0km (v srdci) </div>
                  <div className="detail-item"><Camera size={14} /> Komik, Kuchař, Manžel, Milenec, Vtipálek</div>
                  <div className="detail-item"><GraduationCap size={14} /> Pilný student VŠ</div>
                  <div className="detail-item" style={{ marginTop: '8px', fontWeight: 'bold', fontSize: '16px' }}>
                    <Sparkles size={16} color="#f9c32a" /> Budeš i dnes moje Velentýnka?
                  </div>
                </div>
              </div>

            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="result-card"
            >
              {isSuccess ? (
                <>
                  <div className="result-icon-container bg-yes pulse">
                    <Heart size={44} fill="currentColor" />
                  </div>
                  <h2 className="result-title">OMG ANO! 🎉</h2>
                  <p className="result-text">Máme shodu! <br /> Už se nemůžu dočkat našeho rande.</p>

                  <div className="gallery-grid">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="gallery-item">
                        <img src={`https://picsum.photos/400?random=${i + 10}`} className="gallery-image" alt="Gallery" />
                      </div>
                    ))}
                  </div>
                  <button onClick={reset} className="btn-reset">Zkusit znova (pro radost)</button>
                </>
              ) : (
                <>
                  <div className="result-icon-container bg-no">
                    <X size={44} />
                  </div>
                  <h2 className="result-title">Ups... chybička?</h2>
                  <p className="result-text">To bylo určitě ukliknutí, že jo? <br /> Zkus to radši ještě jednou!</p>
                  <button onClick={reset} className="btn-reset">Zkusit znovu</button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {!showResult && activeTab === 'tinder' && (
        <ActionButtons
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          onUndo={reset}
        />
      )}

      <BottomNav activeTab={activeTab} setActiveTab={handleTabChange} />
    </div>
  );
}
