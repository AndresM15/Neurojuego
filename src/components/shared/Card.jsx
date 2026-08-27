import P from '../../constants/palette';

export default function Card({ children, delay = 0, style: extra = {} }) {
  return (
    <div style={{
      background: P.card,
      borderRadius: 24,
      padding: "32px 28px",
      boxShadow: "0 8px 40px rgba(108,99,255,0.08), 0 2px 8px rgba(0,0,0,0.04)",
      animation: `bounceIn 0.6s cubic-bezier(.4,0,.2,1) ${delay}s both`,
      position: "relative",
      overflow: "hidden",
      ...extra,
    }}>
      {children}
    </div>
  );
}
