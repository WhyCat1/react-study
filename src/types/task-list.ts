import { priorityData } from "@/data/taskListData";

export type TTask = {
  id: number;
  title: string;
  priority: (typeof priorityData)[number];
  dueDate: string;
  isCompleted: boolean;
};
