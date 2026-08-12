import React, { useState, useMemo } from "react";

const GAMES = {
  freefire: {
    name: "Free Fire",
    unit: "Diamond",
    unitPlural: "Diamants",
    accent: "#FF3D8A",
    glow: "#FF3D8A55",
    icon: "flame",
    packs: [
      { id: "ff1", amount: 100, price: 175, bonus: 0 },
      { id: "ff2", amount: 310, price: 500, bonus: 10 },
      { id: "ff3", amount: 520, price: 830, bonus: 20 },
      { id: "ff4", amount: 1060, price: 1650, bonus: 60 },
      { id: "ff5", amount: 2180, price: 3300, bonus: 130 },
      { id: "ff6", amount: 5600, price: 8250, bonus: 400 },
    ],
  },
  pubg: {
    name: "PUBG Mobile",
    unit: "UC",
    unitPlural: "UC",
    accent: "#4CEBFF",
    glow: "#4CEBFF55",
    icon: "crosshair",
    packs: [
      { id: "pg1", amount: 60, price: 190, bonus: 0 },
      { id: "pg2", amount: 325, price: 850, bonus: 25 },
      { id: "pg3", amount: 660, price: 1650, bonus: 60 },
      { id: "pg4", amount: 1800, price: 4200, bonus: 200 },
      { id: "pg5", amount: 3850, price: 8300, bonus: 500 },
      { id: "pg6", amount: 8100, price: 16500, bonus: 1200 },
    ],
  },
  dls: {
    name: "Dream League Soccer",
    unit: "Kòb",
    unitPlural: "Kòb",
    accent: "#3DFF8A",
    glow: "#3DFF8A55",
    icon: "ball",
    packs: [
      { id: "dl1", amount: 15000, price: 150, bonus: 0 },
      { id: "dl2", amount: 65000, price: 500, bonus: 3000 },
      { id: "dl3", amount: 140000, price: 900, bonus: 8000 },
      { id: "dl4", amount: 300000, price: 1700, bonus: 20000 },
      { id: "dl5", amount: 650000, price: 3300, bonus: 50000 },
      { id: "dl6", amount: 1500000, price: 6900, bonus: 150000 },
    ],
  },
};

const STEPS = ["Chwazi", "ID Jwè", "Peman", "Konfimasyon"];
const NATCASH_NUMBER = "42375631";

function GemIcon({ color = "#FFC64B", size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M4 9L8 3H16L20 9L12 21L4 9Z"
        fill={color}
        stroke={color}
        strokeWidth="0.5"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <path d="M4 9H20L12 21L4 9Z" fill="black" opacity="0.15" />
      <path d="M8 3L4 9H20L16 3H8Z" fill="white" opacity="0.25" />
    </svg>
  );
}

function FlameIcon({ color = "#FF3D8A", size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2C12 2 6.5 7 6.5 12.5C6.5 16.6 9.4 19.5 12 19.5C14.6 19.5 17.5 16.6 17.5 12.5C17.5 10.8 16.8 9.3 16 8C16 8 15.5 10 14 10.5C14.8 8.5 14.5 5.5 12 2Z"
        fill={color}
      />
      <path
        d="M12 9C12 9 9.8 11.5 9.8 14C9.8 15.9 10.8 17.3 12 17.3C13.2 17.3 14.2 15.9 14.2 14C14.2 12.7 13.5 11.6 13 11C13 11 12.8 12 12.1 12.2C12.5 11.1 12.5 10 12 9Z"
        fill="black"
        opacity="0.25"
      />
    </svg>
  );
}

function CrosshairIcon({ color = "#4CEBFF", size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.4" fill={color} />
      <path d="M12 1V6" stroke={color} strokeWidth="1.8" />
      <path d="M12 18V23" stroke={color} strokeWidth="1.8" />
      <path d="M1 12H6" stroke={color} strokeWidth="1.8" />
      <path d="M18 12H23" stroke={color} strokeWidth="1.8" />
    </svg>
  );
}

function BallIcon({ color = "#3DFF8A", size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.6" fill="none" />
      <path
        d="M12 6.5L15.6 9.1L14.2 13.3H9.8L8.4 9.1L12 6.5Z"
        fill={color}
      />
      <path d="M12 2.5V6.5" stroke={color} strokeWidth="1.4" />
      <path d="M4.5 8.5L8.4 9.1" stroke={color} strokeWidth="1.4" />
      <path d="M19.5 8.5L15.6 9.1" stroke={color} strokeWidth="1.4" />
      <path d="M6.7 18L9.8 13.3" stroke={color} strokeWidth="1.4" />
      <path d="M17.3 18L14.2 13.3" stroke={color} strokeWidth="1.4" />
    </svg>
  );
}

function GameIcon({ type, color, size }) {
  if (type === "flame") return <FlameIcon color={color} size={size} />;
  if (type === "crosshair") return <CrosshairIcon color={color} size={size} />;
  if (type === "ball") return <BallIcon color={color} size={size} />;
  return <GemIcon color={color} size={size} />;
}

export default function RechajeGame() {
  const [gameKey, setGameKey] = useState("freefire");
  const [step, setStep] = useState(0);
  const [selectedPack, setSelectedPack] = useState(null);
  const [playerId, setPlayerId] = useState("");
  const [playerRegion, setPlayerRegion] = useState("");
  const [txnRef, setTxnRef] = useState("");
  const [senderName, setSenderName] = useState("");
  const [copied, setCopied] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [orderCode, setOrderCode] = useState(null);
  const [error, setError] = useState("");

  const game = GAMES[gameKey];

  const total = useMemo(() => {
    if (!selectedPack) return 0;
    return selectedPack.price;
  }, [selectedPack]);

  function pickGame(k) {
    setGameKey(k);
    setSelectedPack(null);
  }

  function goPack(pack) {
    setSelectedPack(pack);
    setStep(1);
    setError("");
  }

  function goPlayerNext() {
    if (!playerId.trim()) {
      setError("Antre ID jwè ou anvan ou kontinye.");
      return;
    }
    setError("");
    setStep(2);
  }

  function goPaymentNext() {
    if (txnRef.trim().length < 4) {
      setError("Antre referans/kòd transaksyon NatCash ou.");
      return;
    }
    setError("");
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setOrderCode(
        "RG-" + Math.random().toString(36).slice(2, 8).toUpperCase()
      );
      setStep(3);
    }, 1200);
  }

  function restart() {
    setSelectedPack(null);
    setPlayerId("");
    setPlayerRegion("");
    setTxnRef("");
    setOrderCode(null);
    setStep(0);
    setError("");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(1200px 600px at 50% -10%, #161A33 0%, #0B0E1A 55%, #07080F 100%)",
        color: "#EDF1FF",
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "0 0 60px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap');
        * { box-sizing: border-box; }
        .rg-display { font-family: 'Space Grotesk', sans-serif; }
        .rg-mono { font-family: 'JetBrains Mono', monospace; }
        .rg-pack-card { transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
        .rg-pack-card:hover { transform: translateY(-3px); }
        .rg-btn { transition: transform .12s ease, opacity .12s ease, box-shadow .12s ease; }
        .rg-btn:active { transform: scale(0.97); }
        .rg-tab { transition: all .2s ease; }
        input:focus, button:focus-visible { outline: 2px solid #4CEBFF; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .rg-pack-card, .rg-btn { transition: none; }
        }
      `}</style>

      {/* Header */}
      <header
        style={{
          width: "100%",
          maxWidth: 980,
          padding: "28px 20px 10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <GemIcon size={26} />
          <span
            className="rg-display"
            style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3 }}
          >
            SEBAS<span style={{ color: "#4CEBFF" }}>STORE</span>
          </span>
        </div>
        <div
          className="rg-mono"
          style={{
            fontSize: 11,
            color: "#8B93B8",
            border: "1px solid #262A45",
            borderRadius: 20,
            padding: "6px 12px",
          }}
        >
          Livrezon otomatik · 2–5 min
        </div>
      </header>

      {/* Game tabs */}
      <nav
        style={{
          width: "100%",
          maxWidth: 980,
          padding: "14px 20px 0",
          display: "flex",
          gap: 12,
        }}
      >
        {Object.entries(GAMES).map(([k, g]) => (
          <button
            key={k}
            className="rg-tab rg-display"
            onClick={() => pickGame(k)}
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: 14,
              border:
                gameKey === k ? `1px solid ${g.accent}` : "1px solid #1E2240",
              background:
                gameKey === k
                  ? `linear-gradient(135deg, ${g.accent}22, transparent)`
                  : "#12142650",
              color: gameKey === k ? "#fff" : "#8B93B8",
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <GameIcon
              type={g.icon}
              color={g.accent}
              size={18}
            />
            {g.name}
          </button>
        ))}
      </nav>

      {/* Step indicator */}
      <div
        style={{
          width: "100%",
          maxWidth: 980,
          padding: "22px 20px 0",
          display: "flex",
          gap: 6,
        }}
      >
        {STEPS.map((s, i) => (
          <div key={s} style={{ flex: 1 }}>
            <div
              style={{
                height: 3,
                borderRadius: 3,
                background: i <= step ? game.accent : "#1E2240",
                marginBottom: 6,
                transition: "background .3s ease",
              }}
            />
            <div
              className="rg-mono"
              style={{
                fontSize: 10,
                color: i <= step ? "#EDF1FF" : "#565B7E",
                letterSpacing: 0.5,
              }}
            >
              {String(i + 1).padStart(2, "0")} {s.toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      {/* Main card */}
      <main
        style={{
          width: "100%",
          maxWidth: 980,
          padding: "28px 20px 0",
        }}
      >
        {/* STEP 0: Packs */}
        {step === 0 && (
          <div>
            <h1
              className="rg-display"
              style={{ fontSize: 26, fontWeight: 700, margin: "0 0 4px" }}
            >
              Chwazi pak {game.unitPlural.toLowerCase()} ou
            </h1>
            <p style={{ color: "#8B93B8", margin: "0 0 22px", fontSize: 14 }}>
              Peman ap fèt ak MonCash. Chaj la rive dirèk sou kont jwèt ou.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
                gap: 14,
              }}
            >
              {game.packs.map((p) => (
                <button
                  key={p.id}
                  className="rg-pack-card"
                  onClick={() => goPack(p)}
                  style={{
                    textAlign: "left",
                    borderRadius: 16,
                    border: `1px solid #1E2240`,
                    background:
                      "linear-gradient(160deg, #12142E 0%, #0D0F22 100%)",
                    padding: 18,
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = game.accent;
                    e.currentTarget.style.boxShadow = `0 8px 24px ${game.glow}`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#1E2240";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {p.bonus > 0 && (
                    <span
                      className="rg-mono"
                      style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        fontSize: 10,
                        background: `${game.accent}22`,
                        color: game.accent,
                        padding: "3px 8px",
                        borderRadius: 8,
                        fontWeight: 600,
                      }}
                    >
                      +{p.bonus} bonis
                    </span>
                  )}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 10,
                    }}
                  >
                    <GameIcon type={game.icon} color={game.accent} size={18} />
                    <span
                      className="rg-display"
                      style={{ fontSize: 22, fontWeight: 700 }}
                    >
                      {p.amount.toLocaleString()}
                    </span>
                  </div>
                  <div
                    style={{ color: "#8B93B8", fontSize: 12, marginBottom: 14 }}
                  >
                    {game.unit} {game.name}
                  </div>
                  <div
                    className="rg-mono"
                    style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}
                  >
                    {p.price.toLocaleString()} HTG
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 1: Player ID */}
        {step === 1 && selectedPack && (
          <StepShell
            title="Antre ID jwè a"
            subtitle={`${selectedPack.amount.toLocaleString()} ${game.unit} · ${selectedPack.price.toLocaleString()} HTG`}
            accent={game.accent}
            onBack={() => setStep(0)}
          >
            <Field label="ID Jwè" hint="ID la sou pwofil ou nan jwèt la">
              <input
                value={playerId}
                onChange={(e) => setPlayerId(e.target.value)}
                placeholder="egzanp: 8291034567"
                style={inputStyle}
              />
            </Field>
            {gameKey === "pubg" && (
              <Field label="Rejyon (opsyonèl)">
                <input
                  value={playerRegion}
                  onChange={(e) => setPlayerRegion(e.target.value)}
                  placeholder="egzanp: Amerik"
                  style={inputStyle}
                />
              </Field>
            )}
            {error && <ErrorMsg>{error}</ErrorMsg>}
            <PrimaryButton accent={game.accent} onClick={goPlayerNext}>
              Kontinye
            </PrimaryButton>
          </StepShell>
        )}

        {/* STEP 2: Payment */}
        {step === 2 && selectedPack && (
          <StepShell
            title="Fè peman an"
            subtitle={`Total pou peye: ${total.toLocaleString()} HTG`}
            accent={game.accent}
            onBack={() => setStep(1)}
          >
            <div
              style={{
                borderRadius: 14,
                border: `1px solid ${game.accent}55`,
                background: `linear-gradient(135deg, ${game.accent}14, transparent)`,
                padding: 18,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  color: "#8B93B8",
                  textTransform: "uppercase",
                  letterSpacing: 0.6,
                  marginBottom: 8,
                }}
              >
                Etap 1 — Voye kòb la sou NatCash
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
              >
                <span
                  className="rg-mono"
                  style={{ fontSize: 22, fontWeight: 700 }}
                >
                  {NATCASH_NUMBER}
                </span>
                <button
                  className="rg-btn"
                  onClick={() => {
                    navigator.clipboard?.writeText(NATCASH_NUMBER);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  style={{
                    background: "transparent",
                    border: `1px solid ${game.accent}`,
                    color: game.accent,
                    borderRadius: 8,
                    padding: "6px 12px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {copied ? "Kopye ✓" : "Kopye"}
                </button>
              </div>
              <div style={{ fontSize: 12, color: "#8B93B8", marginTop: 8 }}>
                Voye <strong style={{ color: "#fff" }}>{total.toLocaleString()} HTG</strong> sou
                nimewo NatCash sa a, epi retounen isit pou konfime.
              </div>
            </div>

            <div
              style={{
                fontSize: 11,
                color: "#8B93B8",
                textTransform: "uppercase",
                letterSpacing: 0.6,
                marginBottom: 10,
              }}
            >
              Etap 2 — Konfime peman an
            </div>

            <Field label="Non moun ki voye kòb la">
              <input
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="egzanp: Jean Pierre"
                style={inputStyle}
              />
            </Field>
            <Field
              label="Referans / kòd transaksyon NatCash"
              hint="Kòd sa a parèt nan SMS konfimasyon NatCash la"
            >
              <input
                value={txnRef}
                onChange={(e) => setTxnRef(e.target.value)}
                placeholder="egzanp: NC48213950"
                style={inputStyle}
              />
            </Field>

            {error && <ErrorMsg>{error}</ErrorMsg>}

            <PrimaryButton
              accent={game.accent}
              onClick={goPaymentNext}
              disabled={processing}
            >
              {processing ? "N ap verifye…" : "Konfime peman an"}
            </PrimaryButton>
          </StepShell>
        )}

        {/* STEP 3: Confirmation */}
        {step === 3 && orderCode && (
          <div
            style={{
              borderRadius: 20,
              border: `1px solid ${game.accent}55`,
              background: `linear-gradient(160deg, ${game.accent}14, #0D0F22)`,
              padding: 32,
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: game.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 18px",
                fontSize: 26,
              }}
            >
              ✓
            </div>
            <h2 className="rg-display" style={{ fontSize: 22, margin: "0 0 6px" }}>
              Kòmand ou resevwa
            </h2>
            <p style={{ color: "#8B93B8", fontSize: 14, margin: "0 0 20px" }}>
              N ap verifye peman {senderName ? `de ${senderName} ` : ""}sou
              NatCash (referans <strong style={{ color: "#fff" }}>{txnRef}</strong>).
              Yon fwa konfime, {selectedPack.amount.toLocaleString()} {game.unit}{" "}
              ap voye sou ID{" "}
              <strong style={{ color: "#fff" }}>{playerId}</strong>.
            </p>
            <div
              className="rg-mono"
              style={{
                display: "inline-block",
                fontSize: 15,
                letterSpacing: 1,
                background: "#0000004D",
                border: "1px solid #262A45",
                borderRadius: 10,
                padding: "10px 18px",
                marginBottom: 24,
              }}
            >
              {orderCode}
            </div>
            <div>
              <PrimaryButton accent={game.accent} onClick={restart}>
                Fè yon lòt rechaj
              </PrimaryButton>
            </div>
          </div>
        )}
      </main>

      <footer
        style={{
          marginTop: 50,
          color: "#4B5077",
          fontSize: 11,
          textAlign: "center",
          maxWidth: 600,
          padding: "0 20px",
        }}
      >
        Sa se yon demo entèfas. Peman an fèt manyèlman: kliyan voye sou NatCash
        ou, ou verifye referans lan, epi ou voye diamant/UC yo.
      </footer>
    </div>
  );
}

function StepShell({ title, subtitle, accent, onBack, children }) {
  return (
    <div
      style={{
        borderRadius: 20,
        border: "1px solid #1E2240",
        background: "linear-gradient(160deg, #12142E 0%, #0D0F22 100%)",
        padding: 28,
        maxWidth: 480,
      }}
    >
      <button
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          color: "#8B93B8",
          fontSize: 13,
          cursor: "pointer",
          padding: 0,
          marginBottom: 14,
        }}
      >
        ← Retounen
      </button>
      <h2 className="rg-display" style={{ fontSize: 20, margin: "0 0 4px" }}>
        {title}
      </h2>
      <p
        className="rg-mono"
        style={{ color: accent, fontSize: 13, margin: "0 0 22px" }}
      >
        {subtitle}
      </p>
      {children}
    </div>
  );
}

function Field({ label, hint, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label
        style={{
          display: "block",
          fontSize: 13,
          fontWeight: 600,
          marginBottom: 6,
          color: "#EDF1FF",
        }}
      >
        {label}
      </label>
      {children}
      {hint && (
        <div style={{ fontSize: 11, color: "#565B7E", marginTop: 5 }}>
          {hint}
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid #262A45",
  background: "#0B0D1C",
  color: "#EDF1FF",
  fontSize: 14,
  fontFamily: "inherit",
};

function PayOption({ active, onClick, accent, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1,
        padding: "12px 10px",
        borderRadius: 10,
        border: active ? `1px solid ${accent}` : "1px solid #262A45",
        background: active ? `${accent}1A` : "transparent",
        color: active ? "#fff" : "#8B93B8",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}

function ErrorMsg({ children }) {
  return (
    <div
      style={{
        fontSize: 12,
        color: "#FF6B6B",
        background: "#FF6B6B14",
        border: "1px solid #FF6B6B33",
        borderRadius: 8,
        padding: "8px 12px",
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  );
}

function PrimaryButton({ children, accent, onClick, disabled }) {
  return (
    <button
      className="rg-btn"
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        padding: "13px 16px",
        borderRadius: 12,
        border: "none",
        background: disabled ? "#262A45" : accent,
        color: disabled ? "#565B7E" : "#0B0D1C",
        fontWeight: 700,
        fontSize: 14,
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {children}
    </button>
  );
}
