import { TrainingProgress } from "./training-progess.model";

export interface User {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  trainingProgresses: TrainingProgress[];
  isLoginOlderThanOneYear: boolean;
}
