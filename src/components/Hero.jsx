import "./Hero.css";
import heroImg from "../assets/hero.png"; 
import background from "../assets/background.png";
function Hero() {
  return (
    <section className="hero">
      <div className="content">
        <h1>Future Starts Here</h1>
        <p>
          We combine artificial intelligence, advanced engineering and strategic
          consulting.
        </p>
      </div>
    </section>
  );
}

export default Hero;
