import heroImg from "./assets/undraw_in-the-zone_07y7.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias
            blanditiis totam perspiciatis enim doloremque dolores, minima
            ratione quasi cupiditate illum ullam, quas libero. Nostrum ipsa
            aspernatur distinctio ea soluta quisquam!
          </p>
        </div>
      </div>
      <div className="img-container">
        <img src={heroImg} alt="woman and something else" />
      </div>
    </section>
  );
};
export default Hero;
