import { Event } from "./event.type";
import { Member } from "./member.type";
import { Task } from "./task.type";

export type HomeProps = {
  loading: boolean;
  name: string;
  avatar: string;
  activeMembers: Member[];
  totalOnline: number;
  monthEvents: any;
  todayEvents: Event[];
  events: Event[];
  tasks: Task[];
  upcomingEvents: Event[];
}

export type TaskItemProps = {
  canEdit: boolean
  task: Task
  assignedMember: Member | null | undefined
  setTaskToDelete: (value: string | null) => void;
  overdue: boolean;
  isDone: boolean;
  onToggle: (value: Task) => void;
  isToggling: boolean;
}