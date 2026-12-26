import './Hero.css'

function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">
                <p className="eyebrow">A LITTLE MOMENT, FOREVER.</p>

                <h1>
                    Life looks better <br />
                    <span>on film.</span>
                </h1>

                <p className="hero-description">
                    A little photo booth for moments worth keeping.
                    Capture, create and keep your memories.
                </p>

                <button className="hero-button">
                    Start your session ↗
                </button>

            </div>

            <div className="hero-visual">
                <div className="photo-strip">
                    <p>AFTERROLL • 001</p>

                    <div className="photo-frame">01</div>
                    <div className="photo-frame">02</div>
                    <div className="photo-frame">03</div>
                    <div className="photo-frame">04</div>

                    <p>GOOD TIMES, DEVELOPED.</p>
                </div>

            </div>

        </section>
    )
}

export default Hero