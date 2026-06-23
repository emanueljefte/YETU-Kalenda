import { Event } from "./event.type"
import { Task } from "./task.type"

export type CalendarProps = {
  today: string
  setSelectedDay: (v: string) => void
  markedDates: MarkedDates
  activeFilter: "all" | "events" | "tasks"
  setActiveFilter: (activeFilter: "all" | "events" | "tasks") => void
  formatSelectedDay: (day: string) => string
  selectedDay: string
  hasItems: boolean
  filteredEvents: Event[]
  filteredTasks: Task[]
  isOverdue: (v: Task) => boolean
}

type MarkedDates = Record<string, any>