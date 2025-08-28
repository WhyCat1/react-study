import { useState, useRef } from "react";
import { priorityData } from "@/data/taskListData";
import type { TTask } from "@/types/task-list";

export default function NewTask({
  newTaskList,
}: {
  newTaskList: (task: TTask) => void;
}) {
  const [isOpenForm, setIsOpenForm] = useState(false);

  const task = useRef<TTask>({
    id: Date.now(),
    title: "",
    priority: "low",
    dueDate: "",
    isCompleted: false,
  });

  const [isValid, setIsValid] = useState([true, true]);

  function addTask() {
    console.log(task.current);
    const valid = validate();
    setIsValid(valid);
    if (valid.filter((valid) => valid).length != 2) return;
    setIsOpenForm(false);
    newTaskList(task.current);

    task.current = {
      id: Date.now(),
      title: "",
      priority: "low",
      dueDate: "",
      isCompleted: false,
    };
  }

  function validate() {
    return [task.current.title.length !== 0, task.current.dueDate.length !== 0];
  }

  return (
    <div className="task-container">
      <button
        className={`close-button ${isOpenForm ? "open" : ""}`}
        onClick={() => setIsOpenForm((prev) => !prev)}
      >
        +
      </button>

      <h2>Task List with Priority</h2>
      {isOpenForm && (
        <div className="task-form">
          <input
            type="text"
            placeholder="Task title"
            className={!isValid[0] ? "invalid" : ""}
            onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
              (task.current.title = e.target.value)
            }
          />
          <select
            name="priority"
            id="priority"
            defaultValue={priorityData[0]}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              (task.current.priority = e.target
                .value as (typeof priorityData)[number])
            }
          >
            {priorityData.map((priority, index) => (
              <option key={index} value={priority}>
                {priority}
              </option>
            ))}
          </select>

          <input
            type="datetime-local"
            placeholder="Due date"
            className={!isValid[1] ? "invalid" : ""}
            onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
              (task.current.dueDate = e.target.value)
            }
          />
          <button onClick={addTask}>Add Task</button>
        </div>
      )}
    </div>
  );
}
