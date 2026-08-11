import { DiseaseResult, CropType } from '../types';
import { DEMO_DISEASES } from '../data/mockData';

export const aiService = {
  /**
   * Demo AI disease diagnosis service.
   * Processes image Data URI / File, crop type, and symptoms text.
   * Does NOT require external API key.
   */
  async analyzeCropImage(
    imageDataUrl: string | null,
    cropType: CropType,
    symptomsDescription?: string
  ): Promise<DiseaseResult> {
    // Simulate AI inference calculation delay (1.2s)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Look up disease template for selected crop or default to Tomato
    const baseResult = DEMO_DISEASES[cropType] || DEMO_DISEASES.Tomato;

    // Custom image override if uploaded
    const resultImage = imageDataUrl || baseResult.imageUrl;

    // Slight variance on confidence for realism
    const randomConfidence = Math.floor(Math.random() * 5) + (baseResult.confidence - 2);

    return {
      ...baseResult,
      confidence: Math.min(99, Math.max(75, randomConfidence)),
      imageUrl: resultImage,
      symptoms: symptomsDescription 
        ? `${baseResult.symptoms} (User noted: "${symptomsDescription}")` 
        : baseResult.symptoms,
    };
  },
};
