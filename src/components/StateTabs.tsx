import "@/styles/state-tabs.css";
import cardData from "@/data/cardData";
import CardContainer from "./state-tabs/CardContainer";
import { useState } from "react";

//Rus
// 1 - Создайте состояние isOpen для управления открытием и закрытием приложения. Интерфейс скрывается при нажатии на крестик и отображается при нажатии на кнопку "Начать".
// 2 - Реализуйте функционал отображения карточек в зависимости от активного таба. Переключать табы можно как нажатием на кнопки "Prev" и "Next", так и нажатием на сам таб.

//Eng
// 1 - Create a state variable, isOpen, to control opening and closing the app. The interface is hidden when the close icon is clicked and shown when the Start button is pressed.
// 2 - Implement functionality to display cards based on the currently active tab. Tabs can be switched either by clicking the Prev and Next buttons or by clicking directly on the tab itself.

// Grouping cards into three tabs
const tabData = [
  {
    name: "Tab 1",
    cards: [cardData[0], cardData[1]], // Tab 1
  },
  {
    name: "Tab 2",
    cards: [cardData[2], cardData[3]], // Tab 2
  },
  {
    name: "Tab 3",
    cards: [cardData[4]], // Tab 3
  },
];

export default function StateTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  function handleClickTab(index: number) {
    setActiveTab(index);
  }

  return (
    <>
      {!isOpen && (
        <button onClick={() => setIsOpen((prev) => !prev)}>Start</button>
      )}

      {isOpen && (
        <>
          <div className="app">
            <span className="close" onClick={() => setIsOpen(false)}>
              &times;
            </span>
            <h1>State Tabs Card Display</h1>

            <div className="tab-buttons">
              {tabData.map((tab, index) => (
                <button
                  key={index}
                  className={`tab-button ${
                    index === activeTab ? "active" : ""
                  }`}
                  onClick={() => handleClickTab(index)}
                >
                  {tab.name}
                </button>
              ))}
            </div>

            <CardContainer cards={tabData[activeTab].cards} />

            <div className="navigation-buttons">
              <button
                onClick={() =>
                  activeTab > 0 && setActiveTab((activeTab) => activeTab - 1)
                }
                disabled={activeTab === 0}
              >
                &lt; Previous
              </button>
              <button
                onClick={() =>
                  activeTab < tabData.length - 1 &&
                  setActiveTab((activeTab) => activeTab + 1)
                }
                disabled={activeTab === tabData.length - 1}
              >
                Next &gt;
              </button>
            </div>

            <Footer />
          </div>
        </>
      )}
    </>
  );
}

// Footer component listing the technologies used in the project
function Footer() {
  return (
    <footer className="footer">
      <p>
        <strong>Technologies used:</strong> React, JSX, useState, Conditional
        Rendering, CSS Modules, Event Handling.
      </p>
    </footer>
  );
}
