export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: Category;
  organizer: string;
  capacity: number;
  image?: string;
}

export interface EventFormData {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: Category | "";
  organizer: string;
  capacity: string;
}

export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;
