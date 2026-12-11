export default function PendantLights() {
  return (
    <div aria-hidden="true" className="hero-pendants">
      {[0, 1, 2, 3].map((light, index) => (
        <div
          key={light}
          className={`pendant pendant-${index + 1}`}
          style={{ ["--hang" as string]: `${145 + index * 64}px` }}
        >
          <span className="pendant-cord" />
          <span className="pendant-fixture">
            <span className="pendant-bulb" />
          </span>
          <span className="pendant-beam" />
        </div>
      ))}
    </div>
  );
}
