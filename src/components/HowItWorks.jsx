import './HowItWorks.css'

function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">

      <p className="how-label">THE PROCESS</p>

      <h2>Four steps. One little memory.</h2>

      <div className="steps-container">

        <div className="step-card">
          <div className="step-number">1</div>
          <h3>Get Ready</h3>
          <p>Allow camera access and get into position.</p>
        </div>
        <div className="step-card">
          <div className="step-number">2</div>
          <h3>Strike a Pose</h3>
          <p>Take four photos with a countdown.</p>
        </div>
        <div className="step-card">
          <div className="step-number">3</div>
          <h3>Make it yours</h3>
          <p>Choose your favorite photos and customize them with text, frames, or other design elements.</p>
        </div>
        <div className="step-card">
          <div className="step-number">4</div>
          <h3>Keep the Memory</h3>
          <p>Download your photos and create a lasting memory of your special occasion.</p>
        </div>

      </div>

    </section>
  )
}

export default HowItWorks