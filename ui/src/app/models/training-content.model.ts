export interface TrainingContent {
  trainingContentId: number;
  title: string;
  description: string;
  pagesContent: string;
  imagePath: string;
  imageSource: string;
  theme: string;
}

export interface TrainingPage {
  [key: string]: TrainingPage[];
}
