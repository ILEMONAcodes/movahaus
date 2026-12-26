// Curved divider into a coloured section. `fill` = the section's colour.
export default function Wave({ fill }) {
  return (
    <div style={{ background: "#F1EBE3" }} aria-hidden="true">
      <svg className="curve" viewBox="0 0 1440 90" preserveAspectRatio="none">
        <path d="M0,90 C300,6 1140,6 1440,90 L1440,90 L0,90 Z" fill={fill} />
      </svg>
    </div>
  );
}
