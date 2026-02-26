import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

type TasksState = {
  tasks: Task[];
  filter: Filter;
};

const STORAGE_KEY = "tasks-state";

const loadState = (): TasksState => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { tasks: [], filter: "all" };
  try {
    const parsed = JSON.parse(raw) as TasksState;
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      filter: parsed.filter ?? "all",
    };
  } catch {
    return { tasks: [], filter: "all" };
  }
};

const saveState = (state: TasksState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

const initialState: TasksState = loadState();

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action: PayloadAction<string>) {
      state.tasks.push({
        id: crypto.randomUUID(),
        title: action.payload.trim(),
        completed: false,
      });
      saveState(state);
    },
    toggleTask(state, action: PayloadAction<string>) {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
      saveState(state);
    },
    deleteTask(state, action: PayloadAction<string>) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      saveState(state);
    },
    setFilter(state, action: PayloadAction<Filter>) {
      state.filter = action.payload;
      saveState(state);
    },
    clearCompleted(state) {
      state.tasks = state.tasks.filter((t) => !t.completed);
      saveState(state);
    },
    editTask(state, action: PayloadAction<{ id: string; title: string }>) {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task) {
        task.title = action.payload.title.trim();
      }
      saveState(state);
    },
  },
});

export const {
  addTask,
  toggleTask,
  deleteTask,
  setFilter,
  clearCompleted,
  editTask,
} = tasksSlice.actions;
export default tasksSlice.reducer;
