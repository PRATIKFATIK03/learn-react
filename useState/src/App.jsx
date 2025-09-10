import React, { useState } from "react";

export default function App() {
  const [heading, setHeading] = useState("Heading");
  const [input, setinput] = useState("hellow");
  const change = () => {
    setHeading(input);
  };
  return (
    <div className="flex flex-col bg-amber-200 w-screen h-screen items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">{heading}</h1>
      <input
        value={input}
        onChange={(event) => {
          setinput(event.target.value);
        }}
        type="text"
        className="bg-amber-50"
      />
      <button
        onClick={() => {
          change();
        }}
        className="bg-amber-50 p-3"
      >
        Submit
      </button>
    </div>
  );
}
