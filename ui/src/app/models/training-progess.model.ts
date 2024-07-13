// src/app/models/training-progress.model.ts
import { TrainingContent } from './training-data.model';
import { User } from './user.model';


export interface TrainingProgress {
  trainingProgressId: number;
  page: number;
  progression: number;
  user: User;
  trainingContent: TrainingContent;
}
