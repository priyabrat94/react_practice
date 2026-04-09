import "./App.css";
import "./index.css";
import Fundamental from "./components/Fundamental.jsx";
import StartBasicReact from "./components/StartBasicReact.jsx";
import MainCoreComponent from "./components/MainCoreComponent.jsx";
import DynamicContentComponent from "./components/DynamicContentComponent.jsx";
function App() {
  return (
    <>
      <StartBasicReact />
      <Fundamental />
      <main>
        <MainCoreComponent />
        <DynamicContentComponent />
      </main>
    </>
  );
}

export default App;
