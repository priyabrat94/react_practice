import TabButton from "./TabButton.jsx";
import { EXAMPLES } from "../data-with-examples.js";
import { useState } from "react";
export default function DynamicContentComponent() {
  let dynamicValue = <p>Please select a tab to see the tab content...</p>;

  const [dynamicContent, setDynamicContent] = useState(null);
  if (dynamicContent !== null) {
    dynamicValue = (
      <div>
        <h3>{EXAMPLES[dynamicContent].title}</h3>
        <p>{EXAMPLES[dynamicContent].description}</p>
        <pre>
          <code>{EXAMPLES[dynamicContent].code}</code>
        </pre>
      </div>
    );
  }
  return (
    <section id="examples">
      <h2>Examples</h2>
      <menu>
        {/* <TabButton title="Components" /> */}
        <TabButton
          isActive={dynamicContent === "components"}
          onHandleClick={() => handleClick("components")}
        >
          Components
        </TabButton>
        {/* children props , above one also correct*/}
        <TabButton
          isActive={dynamicContent === "jsx"}
          onHandleClick={() => handleClick("jsx")}
        >
          JSX
        </TabButton>
        <TabButton
          isActive={dynamicContent === "configuration"}
          onHandleClick={() => handleClick("configuration")}
        >
          Configuration
        </TabButton>
        <TabButton
          isActive={dynamicContent === "state"}
          onHandleClick={() => handleClick("state")}
        >
          State
        </TabButton>
      </menu>

      <div id="tab-content">{dynamicValue}</div>
    </section>
  );

  function handleClick(tabComponent) {
    console.log(`Clicked on ${tabComponent} tab...!`);
    setDynamicContent(tabComponent);
    console.log(dynamicContent);
  }
}
