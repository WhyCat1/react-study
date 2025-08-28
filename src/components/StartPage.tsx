import { useState } from "react";
import Estore from "./Estore";
import Prac1 from "./Prac-1";
import Love from "./Love";
import StateTabs from "./StateTabs";
import StateCalculator from "./StateCalculator";
import TaskList from "./TaskList";

export default function StartPage() {
  let [coursework, setCoursework] = useState(-1);
  const courseWorkerComponents = [
    {
      name: "E-store",
      jsx: <Estore />,
      img: "/e-store/result.png",
    },
    {
      name: "Prac-1",
      jsx: <Prac1 />,
      img: "/prac-1/result.png",
    },
    {
      name: "Love",
      jsx: <Love />,
      img: "/love/result.png",
    },
    {
      name: "State Tabs",
      jsx: <StateTabs />,
      img: "/state-tabs/result.png",
    },
    {
      name: "State Calculator",
      jsx: <StateCalculator />,
      img: "/state-calculator/result.png",
    },
    {
      name: "Task List",
      jsx: <TaskList />,
      img: "/task-list/result.png",
    },
  ];

  if (courseWorkerComponents[coursework]) {
    return courseWorkerComponents[coursework].jsx;
  } else {
    return (
      <div className="catalog">
        <h1>Select coursework</h1>
        <div className="products">
          {courseWorkerComponents.map((component, index) => (
            <div
              className="product"
              key={index}
              onClick={() => setCoursework(index)}
            >
              <img
                style={{ width: "100%", objectFit: "cover" }}
                src={component.img}
                alt=""
              />
              <h3>{component.name}</h3>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
