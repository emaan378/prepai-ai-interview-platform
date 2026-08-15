import SettingsForm from "../components/SettingsForm";

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z" />
      <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
    </svg>
  );
}

export default function Settings() {
  return (
    <main className="settings-page">
      <div className="settings-container">
        <header className="settings-hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-icon">
                <SparkIcon />
              </span>
              Profile settings
            </div>

            <h1>
              Build your
              <span> interview path.</span>
            </h1>

            <p>
              Personalize your PrepAI experience with the role, experience
              level, and profile details that shape your preparation journey.
            </p>
          </div>

          <div className="readiness-card">
            <div className="readiness-top">
              <div>
                <span className="readiness-label">Profile readiness</span>
                <strong>Ready to personalize</strong>
              </div>

              <div className="readiness-score">80%</div>
            </div>

            <div className="progress-track">
              <div className="progress-value" />
            </div>

            <p>
              Complete your profile to get more relevant interview practice.
            </p>
          </div>
        </header>

        <div className="settings-layout">


          <div className="settings-card">
            <div className="settings-card-header">
              <div>
                <span className="card-kicker">Account preferences</span>
                <h2>Profile settings</h2>
              </div>


            </div>

            <SettingsForm />
          </div>
        </div>
      </div>
    </main>
  );
}