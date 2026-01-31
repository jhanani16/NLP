
export enum EmotionType {
  SADNESS = 'sadness',
  JOY = 'joy',
  LOVE = 'love',
  ANGER = 'anger',
  FEAR = 'fear',
  SURPRISE = 'surprise'
}

export interface AnalysisResult {
  emotion: EmotionType;
  confidence: number;
  scores: Record<EmotionType, number>;
  explanation: string;
  preprocessedText: string;
}

export interface PreprocessingStep {
  name: string;
  result: string;
  description: string;
}

export interface ProjectStats {
  accuracy: string;
  datasetSize: string;
  labelsCount: number;
}
