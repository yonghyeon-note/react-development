import { twMerge } from "tailwind-merge";

export default function App() {
  return (
    <>
      <button
        className={twMerge(
          "m-[0.1em] rounded-[3px] border-2 border-[#bf4f74] bg-transparent px-[1em] py-[0.25em] text-[#bf4f74]",
          "bg-rose-500 text-white",
        )}
      >
        Click Me
      </button>
    </>
  );
}
