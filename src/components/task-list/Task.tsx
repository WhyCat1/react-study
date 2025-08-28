import type { TTask } from "@/types/task-list";

type TaskProps = {
  task: TTask;
  deleteHandler: () => void;
  completeHandler?: () => void;
};

export default function Task({
  task,
  deleteHandler,
  completeHandler,
}: TaskProps) {
  return (
    <div className={`task-item ${task.priority}`}>
      <div className="task-info">
        <div className="title">
          {task.title + " -"}
          <b>
            {" " +
              task.priority.slice(0, 1).toUpperCase() +
              task.priority.slice(1)}
          </b>
        </div>
        <div className="task-deadline">{task.dueDate}</div>
      </div>
      <div className="task-buttons">
        {!task.isCompleted && completeHandler && (
          <button className="complete-button" onClick={completeHandler}>
            Complete
          </button>
        )}
        <button className="delete-button" onClick={deleteHandler}>
          Delete
        </button>
      </div>
    </div>
  );
}
