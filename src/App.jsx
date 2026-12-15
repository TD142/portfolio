import Scene from "./components/scene/scene/Scene";
import About from "./components/about/About";
import Work from "./components/work/Work";
import Experience from "./components/experience/Experience";
import Contact from "./components/contact/Contact";
import "./styles/global.scss";

function App() {
  return (
    <div className="app">
      <Scene />
      <About />
      <Experience />
      <Work />
      <Contact />
    </div>
  );
}

export default App;
