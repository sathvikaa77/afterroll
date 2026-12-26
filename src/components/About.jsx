import './About.css'

function About() {
  return (
    <section className="about" id="about">

      <p className="about-label">THE AFTERROLL EXPERIENCE</p>

      <h2>
        Not just pictures.
        <span> Little memories.</span>
      </h2>

      <p className="about-description">
        Afterroll is a unique photo booth experience that captures your moments on film.
      </p>

      <div className="about-features">
        <div className="about-feature">
          <h3>Capture</h3>
          <p>Step into the booth and strike a pose. Our high-quality cameras will capture your moments in stunning detail.</p>
        </div>
        <div className="about-feature">
          <h3>Create</h3>
          <p>Transform your photos into beautiful keepsakes. Our team will help you design and print your favorite moments.</p>
        </div>
        <div className="about-feature">
          <h3>Keep</h3>
          <p>Take home your printed photos and create a lasting memory of your special occasion.</p>
        </div>
      </div>

    </section>
  )
}

export default About