import { useState, useEffect } from "react";
import type { TTask } from "@/types/task-list";
import Task from "./Task";
import { priorityData } from "@/data/taskListData";

type TaskContainerProps = {
  title: string;
  tasks: TTask[];
  deleteTask: (index: number) => void;
  completeTask?: (index: number) => void;
};
type SortKey = "date" | "priority";
type SortOrder = "asc" | "desc";

export default function TaskContainer({
  title,
  tasks,
  deleteTask,
  completeTask,
}: TaskContainerProps) {
  const [sort, setSort] = useState<{ type: SortKey; order: SortOrder }>({
    type: "date",
    order: "asc",
  });

  const [sortedTasks, setSortedTasks] = useState<TTask[]>([]);

  useEffect(() => {
    let sorted = [...tasks]; // копия массива!

    if (sort.type === "date") {
      sorted.sort((a, b) => {
        const dateA = new Date(a.dueDate).getTime();
        const dateB = new Date(b.dueDate).getTime();
        return sort.order === "asc" ? dateA - dateB : dateB - dateA;
      });
    } else if (sort.type === "priority") {
      sorted.sort((a, b) => {
        const priorityA = priorityData.indexOf(a.priority);
        const priorityB = priorityData.indexOf(b.priority);
        return sort.order === "asc"
          ? priorityA - priorityB
          : priorityB - priorityA;
      });
    }

    setSortedTasks(sorted);
  }, [sort, tasks, priorityData]);

  function handleSort(type: SortKey) {
    setSort((prev) => {
      const oder = prev.order;
      if (prev.type === type) {
        return { type, order: prev.order === "asc" ? "desc" : "asc" };
      }
      return { type, order: oder };
    });
  }

  return (
    <div className="task-container">
      <h2>{title}</h2>
      {completeTask && sortedTasks.length > 0 && (
        <div className="sort-controls">
          <button className="sort-button" onClick={() => handleSort("date")}>
            By Date{" "}
            {sort.type === "date" ? (sort.order === "asc" ? "▲" : "▼") : ""}
          </button>
          <button
            className="sort-button"
            onClick={() => handleSort("priority")}
          >
            By Priority{" "}
            {sort.type === "priority" ? (sort.order === "asc" ? "▲" : "▼") : ""}
          </button>
        </div>
      )}
      <div className="task-list">
        {sortedTasks.map((task: TTask, index) => (
          <Task
            key={index}
            task={task}
            deleteHandler={() => deleteTask(task.id)}
            completeHandler={() => completeTask && completeTask(task.id)}
          />
        ))}
      </div>
    </div>
  );
}
