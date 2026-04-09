import CoreComponents from "./CoreComponent.jsx";
import { CORE_CONCEPTS } from "../data-with-examples.js";
export default function MainCoreComponent() {
  return (
    <section id="core-concepts">
      <ul>
        {/* <CoreComponents
              image={coreComponents}
              title="Components"
              desc="Reusable building blocks of UI."
            />*/}

        {CORE_CONCEPTS.map((concept) => (
          <CoreComponents
            key={concept.title}
            {...concept}
            // image={concept.image}
            // title={concept.title}
            // description={concept.description}
          />
        ))}

        {/* <CoreComponents {...CORE_CONCEPTS[1]} />
            <CoreComponents {...CORE_CONCEPTS[2]} />
            <CoreComponents {...CORE_CONCEPTS[3]} /> */}
      </ul>
    </section>
  );
}
