import "./Home.css";

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">Autonomous Experiments Lab</p>
        <h1>All Things Robotics...</h1>
        <p className="subtitle">
          AEL develops software, experiments, and robotics platforms for UAVs,
          ground rovers, and future autonomous products.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            Explore
          </a>
        </div>
      </section>

      <section className="section">
        <h2>Mission</h2>
        <p>
          Build reliable autonomy software and tools that move from simulation
          to real-world deployment with confidence.
        </p>
      </section>

      <section id="projects" className="section">
        <h2>Our Research</h2>
        <div className="grid">
          <article className="card">
            <h3>Aerial Systems</h3>
            <p>UAVs & HAPS</p>
          </article>
          <article className="card">
            <h3> Terrestrial Systems</h3>
            <p>From Agriculture to Supply-Chain</p>
          </article>
          <article className="card">
            <h3>Systems Engineering</h3>
            <p>From Design to Deployment</p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Vision</h2>
        <p>
          Create a full-stack autonomy platform that enables future AEL ventures
          across mobility, robotics, and intelligent systems.
        </p>
      </section>
    </main>
  );
}