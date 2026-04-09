import "../index.css";
import reactCoreimg from "../assets/react-core-concepts.png";

function Headers() {
  const getDynamicHeaders = DynamicRandomHeaders();

  return (
    <div>
      <header>
        <h1>React is a JavaScript library for building user interfaces.</h1>

        <img src={reactCoreimg} alt="React Core Concepts" />
        <p>
          {getDynamicHeaders} concepts of React include components, props,
          state, and hooks.
        </p>
      </header>
    </div>
  );
}

const coreDynamicvalue = [
  "Fundamental,",
  "components,",
  "props,",
  "state,",
  "hooks,",
];

function DynamicRandomHeaders() {
  const randomIndex = Math.floor(Math.random() * coreDynamicvalue.length);
  return coreDynamicvalue[randomIndex];
}
export default Headers;
