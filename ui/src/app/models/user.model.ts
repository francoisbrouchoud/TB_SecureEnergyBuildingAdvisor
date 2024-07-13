import { TrainingProgress } from "./training-progess.model";

export interface User {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  type: string;
  password: string;
  trainingProgresses: TrainingProgress[];
}
