export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  isCustom?: boolean;
}

export interface DateAssignment {
  [dateKey: string]: Restaurant | null;
}

export interface Promise {
  id: string;
  text: string;
  completed: boolean;
  isCustom?: boolean;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  userId?: string; // For backend integration
}

export interface AppState {
  currentPage: "proposal" | "heartfelt" | "promises" | "planner";
  heartfeltMessage: string;
  promises: Promise[];
}
