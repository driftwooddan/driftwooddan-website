export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="location">📍 Jacksonville, FL · May 2026</p>
        <h2>Coder. Problem Solver. AI Tinkerer.</h2>
        <h1>Dan Builds Things.</h1>
        <p className="bio">
          I'm Dan — I write code, break things, and fix them. I'm drawn to the
          intersection of <mark>technology and creativity</mark>, with a healthy
          obsession for <mark>AI</mark>, mindfulness, and living well on the
          coast of Florida.
        </p>
      </section>

      <div className="fez-island">
        <svg
          className="pixel-island"
          viewBox="0 0 32 32"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="crispEdges"
        >
          {/* Sky background */}
          <rect width="32" height="32" fill="#5bc8e8" />

          {/* Clouds */}
          <rect x="2" y="3" width="4" height="2" fill="#ffffff" />
          <rect x="1" y="4" width="6" height="2" fill="#ffffff" />
          <rect x="22" y="6" width="4" height="2" fill="#ffffff" />
          <rect x="21" y="7" width="6" height="2" fill="#ffffff" />

          {/* Main island base - stone */}
          <rect x="8" y="22" width="16" height="4" fill="#8b7355" />
          <rect x="9" y="26" width="14" height="2" fill="#7a6248" />
          <rect x="10" y="28" width="12" height="2" fill="#6b5240" />
          <rect x="12" y="30" width="8" height="2" fill="#5c4435" />

          {/* Grass top */}
          <rect x="8" y="20" width="16" height="2" fill="#4a9e4a" />
          <rect x="9" y="19" width="14" height="1" fill="#5ab55a" />

          {/* Left floating mini island */}
          <rect x="1" y="16" width="5" height="2" fill="#8b7355" />
          <rect x="1" y="14" width="5" height="2" fill="#4a9e4a" />

          {/* Right floating mini island */}
          <rect x="26" y="18" width="5" height="2" fill="#8b7355" />
          <rect x="26" y="16" width="5" height="2" fill="#4a9e4a" />

          {/* Building - main tower */}
          <rect x="13" y="14" width="6" height="6" fill="#d4c4a0" />
          <rect x="14" y="12" width="4" height="2" fill="#c4b490" />
          <rect x="15" y="10" width="2" height="2" fill="#b4a480" />

          {/* Building windows */}
          <rect x="14" y="15" width="2" height="2" fill="#5bc8e8" />
          <rect x="17" y="15" width="2" height="2" fill="#5bc8e8" />

          {/* Door */}
          <rect x="15" y="18" width="2" height="2" fill="#7a5c3a" />

          {/* Small house left */}
          <rect x="8" y="17" width="4" height="3" fill="#c4b490" />
          <rect x="8" y="16" width="4" height="1" fill="#e05c3a" />
          <rect x="9" y="18" width="1" height="2" fill="#5bc8e8" />

          {/* Small house right */}
          <rect x="20" y="17" width="4" height="3" fill="#c4b490" />
          <rect x="20" y="16" width="4" height="1" fill="#4a7e4a" />
          <rect x="22" y="18" width="1" height="2" fill="#5bc8e8" />

          {/* Trees */}
          <rect x="10" y="17" width="1" height="3" fill="#7a5c3a" />
          <rect x="9" y="15" width="3" height="3" fill="#2a7e2a" />
          <rect x="22" y="17" width="1" height="3" fill="#7a5c3a" />
          <rect x="21" y="15" width="3" height="3" fill="#2a7e2a" />

          {/* Vines hanging */}
          <rect x="10" y="24" width="1" height="3" fill="#4a9e4a" />
          <rect x="14" y="25" width="1" height="4" fill="#4a9e4a" />
          <rect x="20" y="24" width="1" height="3" fill="#4a9e4a" />
        </svg>
      </div>

      <section className="pillars">
        <div className="pillar">
          <h3>Code</h3>
          <p>Building websites, apps, and AI-powered tools — learning something new every day.</p>
        </div>
        <div className="pillar">
          <h3>Mind</h3>
          <p>Mindfulness and intentional living. Slowing down to move faster.</p>
        </div>
        <div className="pillar">
          <h3>Body</h3>
          <p>Health nerd. Always experimenting, always optimizing.</p>
        </div>
      </section>
    </>
  );
}
