import { useState } from "react";
import NewTask from "./task-list/NewTask";
import Footer from "./task-list/Footer";
import TaskContainer from "./task-list/TaskContainer";
import type { TTask } from "@/types/task-list";
import "@/styles/task-list.css";

export default function TaskList() {
  const [taskList, setTaskList] = useState([] as TTask[] | []);
  const addTaskToList = (newTask: TTask) => {
    setTaskList([...taskList, newTask]);
    console.log(taskList);
  };

  const deleteTask = (id: number) => {
    const newTaskList = [...taskList].filter((task) => task.id !== id);
    setTaskList(newTaskList);
  };

  const completeTask = (id: number) => {
    const newTaskList = [...taskList];
    const taskIndex = newTaskList.findIndex((task) => task.id === id);
    newTaskList[taskIndex].isCompleted = true;
    setTaskList(newTaskList);
  };

  return (
    <div className="app">
      <NewTask newTaskList={addTaskToList} />
      <div className="task-list">
        <TaskContainer
          title="Tasks:"
          tasks={taskList.filter((task) => !task.isCompleted)}
          deleteTask={deleteTask}
          completeTask={completeTask}
        />
      </div>
      <div className="task-list">
        <TaskContainer
          title="Completed tasks:"
          tasks={taskList.filter((task) => task.isCompleted)}
          deleteTask={deleteTask}
        />
      </div>
      <Footer />
    </div>
  );
}
