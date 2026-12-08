import { container, button, active } from "./App.css.ts";

export default function App() {
  const isActive = true;

  return (
    <div className={container}>
      <button className={`${button} ${isActive && active}`}>Click Me</button>
    </div>
  );
}
