import "@/styles/love.css";
import { useState } from "react";

export default function Love() {
  const [count, setCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(0);

  function activate(id: number) {
    setIsHovering(id);
  }

  function leave() {
    setIsHovering(0);
  }

  function toggle() {
    setIsOpen((prev) => !prev);
  }

  return (
    <>
      {isOpen ? (
        <span onClick={toggle} className="cross" style={{ color: "#ffffffff" }}>
          &times;
        </span>
      ) : (
        <button onClick={toggle}>Start</button>
      )}

      {isOpen && (
        <>
          <h1>Vite + React = {count > 2 ? "Love" : ""}</h1>

          <div className="logo-container">
            <img
              src="/love/vite.svg"
              className={`logo ${
                count > 0 || isHovering === 1 ? "active" : ""
              }`}
              onMouseEnter={activate.bind(null, 1)}
              onMouseLeave={leave}
              alt="Vite logo"
            />
            <p>+</p>
            <img
              src="/love/react.svg"
              className={`logo ${
                count > 1 || isHovering === 2 ? "active" : ""
              }`}
              onMouseEnter={activate.bind(null, 2)}
              onMouseLeave={leave}
              alt="React logo"
            />
            <p>=</p>
            <img
              src="/love/love.svg"
              className={`logo ${
                count > 2 || isHovering === 3 ? "active" : ""
              }`}
              onMouseEnter={activate.bind(null, 3)}
              onMouseLeave={leave}
              alt="Love logo"
            />
          </div>

          <hr />

          <div className="cont">
            <p className="count-paragraph">count is {count}</p>
            <div className="increment-buttons">
              <button onClick={() => count < 3 && setCount((prev) => prev + 1)}>
                +1
              </button>
              <button onClick={() => count > 0 && setCount((prev) => prev - 1)}>
                -1
              </button>
              <button onClick={() => setCount(0)}>Reset</button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
