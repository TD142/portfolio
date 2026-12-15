import Skills from "../skills/Skills";
import "./About.scss";
import FadeInSection from "../fade-in/FadeIn";

const About = () => {
  return (
    <FadeInSection>
      <div className="about">
        <div className="about__container">
          <h4>About</h4>
          <p className="about__text">
            Product-minded full-stack engineer (React, Angular, ASP.NET Core,
            AWS) with 4+ years building production web apps: document editors,
            dashboards, component libraries, integrations, AI features and the
            infrastructure behind them. I take features from user problem to
            release, working independently in remote teams.
          </p>
          <p className="about__text">
            My background in music shaped how I work — both fields take a
            structured source (notation, code) and turn it into something
            people experience. That creative thread still runs through what I
            build.
          </p>
        </div>

        <Skills />
      </div>
    </FadeInSection>
  );
};

export default About;
