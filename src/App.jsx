import React, { useEffect, useMemo, useState } from "react";
import { ADVENT_DAYS, getSystemAdventDay } from "./data/adventDays";
import { playCopySound, playLockedSound, playOpenGiftSound } from "./utils/soundEffects";
import { BackgroundSparkles, ConfettiBurst } from "./components/BackgroundEffects";
import { Navbar } from "./components/Navbar";
import { HeroProgress } from "./components/HeroProgress";
import { DemoControls } from "./components/DemoControls";
import { AdventTile } from "./components/AdventTile";
import { RewardToast } from "./components/RewardToast";
import { HowToModal, LoginModal, RewardsModal } from "./components/Modals";
import { WelcomeEnvelopeModal } from "./components/WelcomeEnvelopeModal";

const STORAGE_KEY = "merry_calendar_state_v2";

export default function App() {
  const systemDay = useMemo(() => getSystemAdventDay(), []);

  const loadSavedState = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("merry_calendar_state_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          openedDays: Array.isArray(parsed.openedDays) ? parsed.openedDays : [],
          favoriteDays: Array.isArray(parsed.favoriteDays) ? parsed.favoriteDays : [],
          completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
          demoMode: typeof parsed.demoMode === "boolean" ? parsed.demoMode : systemDay === 0,
          simulatedDay: typeof parsed.simulatedDay === "number" ? parsed.simulatedDay : Math.max(1, systemDay || 8),
          userName: typeof parsed.userName === "string" ? parsed.userName : "",
          snowEnabled: typeof parsed.snowEnabled === "boolean" ? parsed.snowEnabled : true,
          soundEnabled: typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true,
          hasSeenWelcome: typeof parsed.hasSeenWelcome === "boolean" ? parsed.hasSeenWelcome : false,
        };
      }
    } catch (e) {
      console.warn("No se pudo leer localStorage:", e);
    }
    return {
      openedDays: [],
      favoriteDays: [],
      completedChallenges: [],
      demoMode: systemDay === 0,
      simulatedDay: systemDay > 0 ? systemDay : 8,
      userName: "",
      snowEnabled: true,
      soundEnabled: true,
      hasSeenWelcome: false,
    };
  };

  const initial = useMemo(loadSavedState, []);

  const [openedDays, setOpenedDays] = useState(initial.openedDays);
  const [favoriteDays, setFavoriteDays] = useState(initial.favoriteDays);
  const [completedChallenges, setCompletedChallenges] = useState(initial.completedChallenges);
  const [demoMode, setDemoMode] = useState(initial.demoMode);
  const [simulatedDay, setSimulatedDay] = useState(initial.simulatedDay);
  const [userName, setUserName] = useState(initial.userName);
  const [snowEnabled, setSnowEnabled] = useState(initial.snowEnabled);
  const [soundEnabled, setSoundEnabled] = useState(initial.soundEnabled);
  const [hasSeenWelcome, setHasSeenWelcome] = useState(initial.hasSeenWelcome);

  const [filter, setFilter] = useState("all");
  const [activeReward, setActiveReward] = useState(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [shakingDay, setShakingDay] = useState(null);
  const [justOpenedDay, setJustOpenedDay] = useState(null);
  const [lockedNotice, setLockedNotice] = useState(null);
  const [confettiState, setConfettiState] = useState({ key: 0, isSpecial: false });

  const [showWelcomeModal, setShowWelcomeModal] = useState(!initial.hasSeenWelcome);
  const [showRewardsModal, setShowRewardsModal] = useState(false);
  const [showHowToModal, setShowHowToModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginInput, setLoginInput] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          openedDays,
          favoriteDays,
          completedChallenges,
          demoMode,
          simulatedDay,
          userName,
          snowEnabled,
          soundEnabled,
          hasSeenWelcome,
        })
      );
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
    }
  }, [openedDays, favoriteDays, completedChallenges, demoMode, simulatedDay, userName, snowEnabled, soundEnabled, hasSeenWelcome]);

  const currentDay = demoMode ? simulatedDay : systemDay;

  // 2 puntos de bienvenida + puntos por regalo abierto + 3 por cada reto diario completado
  const totalPoints = useMemo(() => {
    const giftPoints = openedDays.reduce((acc, dayNum) => {
      const found = ADVENT_DAYS.find((d) => d.day === dayNum);
      return acc + (found ? found.pointsBonus : 5);
    }, 0);
    return 2 + giftPoints + completedChallenges.length * 3;
  }, [openedDays, completedChallenges]);

  const progressPercent = Math.round((openedDays.length / 24) * 100);

  const visibleDays = useMemo(() => {
    return ADVENT_DAYS.filter((item) => {
      const isOpened = openedDays.includes(item.day);
      const isAvailable = item.day <= currentDay;
      const isLocked = !isAvailable && !isOpened;

      if (filter === "available") return isAvailable && !isOpened;
      if (filter === "opened") return isOpened;
      if (filter === "locked") return isLocked;
      return true;
    });
  }, [filter, openedDays, currentDay]);

  const handleTileClick = (item) => {
    const isOpened = openedDays.includes(item.day);
    const isAvailable = item.day <= currentDay;

    if (!isAvailable && !isOpened) {
      if (soundEnabled) playLockedSound();
      setShakingDay(item.day);
      setLockedNotice(
        demoMode
          ? `El Día ${item.day} está bloqueado. Sube el selector de "Día actual" a ${item.day} o más para probarlo.`
          : `El Día ${item.day} se desbloqueará el ${item.day} de diciembre. ¡Activa el Modo Demo si quieres probarlo hoy!`
      );
      setTimeout(() => setShakingDay(null), 460);
      return;
    }

    setLockedNotice(null);

    if (!isOpened) {
      setOpenedDays((prev) => [...prev, item.day].sort((a, b) => a - b));
      setJustOpenedDay(item.day);
      setConfettiState({ key: Date.now(), isSpecial: item.isSpecial });
      if (soundEnabled) playOpenGiftSound(item.isSpecial);
      setTimeout(() => setJustOpenedDay(null), 500);
    }

    setActiveReward(item);
    setCopiedCode(false);
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (soundEnabled) playCopySound();
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  const handleToggleFavorite = (dayNum) => {
    setFavoriteDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const handleToggleChallenge = (dayNum) => {
    setCompletedChallenges((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  const handleUnlockAllDemo = () => {
    setDemoMode(true);
    setSimulatedDay(24);
  };

  const handleResetProgress = () => {
    setOpenedDays([]);
    setFavoriteDays([]);
    setCompletedChallenges([]);
    setActiveReward(null);
    setLockedNotice(null);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const trimmed = loginInput.trim();
    if (!trimmed) return;
    setUserName(trimmed);
    setLoginInput("");
    setShowLoginModal(false);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <BackgroundSparkles snowEnabled={snowEnabled} />
      <ConfettiBurst burstKey={confettiState.key} isSpecial={confettiState.isSpecial} />

      <Navbar
        totalPoints={totalPoints}
        userName={userName}
        snowEnabled={snowEnabled}
        soundEnabled={soundEnabled}
        onToggleSnow={() => setSnowEnabled((v) => !v)}
        onToggleSound={() => setSoundEnabled((v) => !v)}
        onScrollTo={scrollToSection}
        onOpenRewards={() => setShowRewardsModal(true)}
        onOpenHowTo={() => setShowHowToModal(true)}
        onOpenLogin={() => setShowLoginModal(true)}
        onLogout={() => setUserName("")}
      />

      <main id="inicio" className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24">
        <HeroProgress currentDay={currentDay} openedCount={openedDays.length} progressPercent={progressPercent} />

        <DemoControls
          demoMode={demoMode}
          simulatedDay={simulatedDay}
          systemDay={systemDay}
          filter={filter}
          onToggleDemo={() => setDemoMode((v) => !v)}
          onChangeSimulatedDay={setSimulatedDay}
          onChangeFilter={setFilter}
          onUnlockAll={handleUnlockAllDemo}
          onReset={handleResetProgress}
        />

        {lockedNotice && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-xmas-wine/90 border border-xmas-salmon/40 text-cream text-xs sm:text-sm flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <span className="text-xmas-mustard font-bold">🔒</span>
              <span>{lockedNotice}</span>
            </div>
            <button
              onClick={() => setLockedNotice(null)}
              className="text-cream/75 hover:text-cream font-bold px-2"
              aria-label="Cerrar aviso"
            >
              ✕
            </button>
          </div>
        )}

        <section id="calendario" aria-label="Calendario de 24 días">
          {visibleDays.length === 0 ? (
            <div className="text-center py-16 bg-forest-dark/60 rounded-2xl border border-cream/15">
              <p className="text-cream/85 text-sm">No hay días que coincidan con este filtro todavía.</p>
              <button
                type="button"
                onClick={() => setFilter("all")}
                className="mt-3 px-4 py-2 rounded-xl bg-xmas-mustard text-forest-dark text-xs font-bold"
              >
                Ver los 24 días
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {visibleDays.map((item) => {
                const isOpened = openedDays.includes(item.day);
                const isAvailable = item.day <= currentDay;
                const isLocked = !isAvailable && !isOpened;

                return (
                  <AdventTile
                    key={item.day}
                    item={item}
                    isOpened={isOpened}
                    isAvailable={isAvailable}
                    isLocked={isLocked}
                    isShaking={shakingDay === item.day}
                    isPopping={justOpenedDay === item.day}
                    isFavorite={favoriteDays.includes(item.day)}
                    onClick={handleTileClick}
                  />
                );
              })}
            </div>
          )}
        </section>
      </main>

      <RewardToast
        activeReward={activeReward}
        copiedCode={copiedCode}
        isFavorite={activeReward ? favoriteDays.includes(activeReward.day) : false}
        isChallengeDone={activeReward ? completedChallenges.includes(activeReward.day) : false}
        onCopyCode={handleCopyCode}
        onToggleFavorite={handleToggleFavorite}
        onToggleChallenge={handleToggleChallenge}
        onClose={() => setActiveReward(null)}
      />

      <RewardsModal
        isOpen={showRewardsModal}
        openedDays={openedDays}
        favoriteDays={favoriteDays}
        onClose={() => setShowRewardsModal(false)}
        onSelectAndCopy={(reward) => {
          setActiveReward(reward);
          handleCopyCode(reward.code);
        }}
      />

      <HowToModal
        isOpen={showHowToModal}
        onClose={() => setShowHowToModal(false)}
        onReplayWelcome={() => setShowWelcomeModal(true)}
      />

      <WelcomeEnvelopeModal
        isOpen={showWelcomeModal}
        userName={userName}
        onSkip={() => {
          setHasSeenWelcome(true);
          setShowWelcomeModal(false);
        }}
        onComplete={() => {
          setHasSeenWelcome(true);
          setShowWelcomeModal(false);
          scrollToSection("calendario");
        }}
      />

      <LoginModal
        isOpen={showLoginModal}
        loginInput={loginInput}
        onChangeInput={setLoginInput}
        onSubmit={handleLoginSubmit}
        onClose={() => setShowLoginModal(false)}
      />
    </div>
  );
}
