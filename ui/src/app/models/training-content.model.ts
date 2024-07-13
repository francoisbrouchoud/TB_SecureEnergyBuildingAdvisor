export interface TrainingContent {
  trainingContentId: number;
  title: string;
  description: string;
  pagesContent: string;
}

export interface TrainingPage {
  [key: string]: TrainingPage[];
}
