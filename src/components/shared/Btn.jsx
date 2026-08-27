import P from '../../constants/palette';
import sounds from '../../sounds/SoundEngine';

export default function Btn({ children, onClick, color = P.primary, style: extra = {}, icon, delay = 0 }) {
  return (
    <button
      onClick={() => { sounds.click(); onClick?.(); }}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        width: "100%", marginTop: 20, padding: "16px 24px",
        background: `linear-gradient(135deg, ${color}, ${color}dd)`,
        color: "#fff", border: "none", borderRadius: 16,
        fontSize: 17, fontWeight: 700, cursor: "pointer",
        boxShadow: `0 4px 20px ${color}44`,
        animation: `slideUp 0.5s ease-out ${delay}s both`,
        ...extra,
      }}
    >
      {icon && <span style={{ fontSize: 20 }}>{icon}</span>}
      {children}
    </button>
  );
}
