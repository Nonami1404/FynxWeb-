import './section1.css';

function Section1() {
    return (
        <div>
            <section className="hero" id="home">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <h1>
                                Digital <span className="highlight">Innovation</span>
                                <br />
                                Meets Excellence
                            </h1>
                            <p>
                                We architect tomorrow's technology today. From AI-powered
                                solutions to cloud infrastructure, we transform businesses
                                through cutting-edge digital innovation.
                            </p>
                            <div className="hero-buttons">
                                <a href="#services" className="btn">Explore Solutions</a>
                                <a href="#contact" className="btn btn-outline">Start Project</a>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <div className="code-block">
                                <div className="code-content">
                                    <div className="code-line">const innovation = () =&gt; &#123;</div>
                                    <div className="code-line">&nbsp;&nbsp;return (technology + creativity);</div>
                                    <div className="code-line">&#125;</div>
                                    <div className="code-line">// Building the future</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Section1;
