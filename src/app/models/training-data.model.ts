export interface TrainingPage {
  title: string;
  text: string;
  image: string;
}

export type TrainingTopic = 'electricite' | 'chauffage' | 'economie-d-energie';

export interface TrainingContent {
  [key: string]: TrainingPage[];
}

export interface TrainingData {
  electricite: TrainingContent;
  chauffage: TrainingContent;
  'economie-d-energie': TrainingContent;
}
