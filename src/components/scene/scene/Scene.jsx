import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useState } from "react";
import MainAnimation from "../main-animation/MainAnimation";
import TextTransition, { presets } from "react-text-transition";
import FadeInSection from "../../fade-in/FadeIn";
import "./Scene.scss";

const words = ["Engineer", "Creative"];

const Scene = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => setIndex((index) => index + 1), 3000);
    return () => clearTimeout(intervalId);
  }, []);

  return (
    <FadeInSection>
      <div className="scene">
        <div>
          <span className="scene__line" aria-hidden="true" />
          <div className="scene__container">
            <h1 className="scene__container__top-text">Thomas Daley</h1>
            <div className="scene__container__bottom-text">
              <TextTransition springConfig={presets.wobbly}>
                {words[index % words.length]}
              </TextTransition>
            </div>
            <p className="scene__container__role">
              Product-minded full-stack engineer · React, .NET, AWS and AI
            </p>
            <p className="scene__container__availability">
              Available for remote roles and contracts from January 2027
            </p>
            <div className="scene__container__actions">
              <a href="#experience" className="scene__button scene__button--primary">
                View experience
              </a>
              <a href="#contact" className="scene__button">
                Get in touch
              </a>
              <a
                href="/Thomas_Daley_CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="scene__button scene__button--cv"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="canvas">
            <Canvas>
              <OrbitControls enableZoom={false} />
              <ambientLight intensity={0.5} />
              <directionalLight position={[-2, 10, 2]} intensity={0.5} />
              <Suspense>
                <MainAnimation />
              </Suspense>
            </Canvas>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
};

export default Scene;
