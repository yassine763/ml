import React from 'react';
import { InteractiveVisualId, LanguageMode } from '../types/course';
import {
  ComplexityCurveVisual,
  DatasetSplitVisual,
  ThresholdRuleVisual,
} from './visuals/Chapter1Visuals';
import { KnnSandboxVisual, ScalingCompareVisual } from './visuals/Chapter2Visuals';
import { SvmSandboxVisual } from './visuals/Chapter3Visuals';
import { HogLabVisual, LbpLabVisual } from './visuals/Chapter4Visuals';

interface InteractiveVisualsProps {
  visualId: InteractiveVisualId;
  lang: LanguageMode;
}

export const InteractiveVisuals: React.FC<InteractiveVisualsProps> = ({
  visualId,
  lang,
}) => {
  switch (visualId) {
    case 'threshold-rule':
      return <ThresholdRuleVisual lang={lang} />;
    case 'dataset-split':
      return <DatasetSplitVisual lang={lang} />;
    case 'complexity-curve':
      return <ComplexityCurveVisual lang={lang} />;
    case 'knn-sandbox':
      return <KnnSandboxVisual lang={lang} />;
    case 'scaling-compare':
      return <ScalingCompareVisual lang={lang} />;
    case 'svm-sandbox':
      return <SvmSandboxVisual lang={lang} />;
    case 'hog-lab':
      return <HogLabVisual lang={lang} />;
    case 'lbp-lab':
      return <LbpLabVisual lang={lang} />;
    default:
      return null;
  }
};
