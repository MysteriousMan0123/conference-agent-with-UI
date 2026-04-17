import { useState, useCallback, useRef } from "react";

export function useStepProgress(totalSteps, stepIntervalMs = 2200) {
  const [currentStep, setCurrentStep] = useState(-1);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const start = useCallback(() => {
    stepRef.current = 0;
    setCurrentStep(0);
    timerRef.current = setInterval(() => {
      stepRef.current += 1;
      if (stepRef.current < totalSteps - 1) {
        setCurrentStep(stepRef.current);
      } else {
        clearInterval(timerRef.current);
      }
    }, stepIntervalMs);
  }, [totalSteps, stepIntervalMs]);

  const finish = useCallback(() => {
    clearInterval(timerRef.current);
    setCurrentStep(totalSteps);
  }, [totalSteps]);

  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    setCurrentStep(-1);
  }, []);

  return { currentStep, start, finish, reset };
}
