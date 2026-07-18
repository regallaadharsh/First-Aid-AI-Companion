import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { useState, useEffect } from "react";
import StepByStepGuide from "@/components/step-by-step-guide";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useVoiceSynthesis } from "@/hooks/use-voice-synthesis";
import type { EmergencyType, EmergencyStep } from "@shared/schema";

export default function EmergencyGuide() {
  const { emergencyType } = useParams<{ emergencyType: string }>();
  const [, setLocation] = useLocation();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const { speak, stop } = useVoiceSynthesis();

  const { data: emergencyTypeData } = useQuery<EmergencyType>({
    queryKey: ["/api/emergency-types", emergencyType],
  });

  const { data: steps } = useQuery<EmergencyStep[]>({
    queryKey: ["/api/emergency-types", emergencyType, "steps"],
  });

  const currentStep = steps?.[currentStepIndex];
  const totalSteps = steps?.length || 0;
  const progressPercentage = totalSteps > 0 ? ((currentStepIndex + 1) / totalSteps) * 100 : 0;

  useEffect(() => {
    if (isVoiceEnabled && currentStep) {
      speak(currentStep.audioText);
    }
  }, [currentStepIndex, isVoiceEnabled, currentStep, speak]);

  const handleNextStep = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleToggleVoice = () => {
    if (isVoiceEnabled) {
      stop();
      setIsVoiceEnabled(false);
    } else {
      setIsVoiceEnabled(true);
      if (currentStep) {
        speak(currentStep.audioText);
      }
    }
  };

  const handleRepeatStep = () => {
    if (currentStep && isVoiceEnabled) {
      speak(currentStep.audioText);
    }
  };

  if (!emergencyTypeData || !steps) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" data-testid="loading-emergency-guide">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emergency mx-auto mb-4"></div>
          <p className="text-gray-600">Loading emergency guide...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-40 flex flex-col h-full" data-testid="emergency-guide-container">
      {/* Guide Header */}
      <div className="bg-emergency text-white p-4 flex items-center justify-between" data-testid="guide-header">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-red-700 p-2"
          onClick={() => setLocation("/")}
          data-testid="button-back-home"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h2 className="text-lg font-bold" data-testid="text-emergency-title">
          {emergencyTypeData.name}
        </h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-red-700 p-2"
          onClick={handleToggleVoice}
          data-testid="button-toggle-voice"
        >
          {isVoiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </Button>
      </div>

      {/* Progress Indicator */}
      <div className="bg-gray-100 p-4" data-testid="progress-section">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
          <span data-testid="text-step-counter">
            Step {currentStepIndex + 1} of {totalSteps}
          </span>
          <span data-testid="text-estimated-time">{emergencyTypeData.estimatedTime}</span>
        </div>
        <Progress value={progressPercentage} className="h-2" data-testid="progress-bar" />
      </div>

      {/* Step Content */}
      <div className="flex-1 overflow-y-auto" data-testid="step-content-container">
        <StepByStepGuide 
          step={currentStep}
          stepNumber={currentStepIndex + 1}
          totalSteps={totalSteps}
        />
      </div>

      {/* Navigation Controls */}
      <div className="bg-white border-t border-gray-200 p-4" data-testid="navigation-controls">
        <div className="flex space-x-3 mb-3">
          <Button
            variant="outline"
            className="flex-1 py-4"
            onClick={handlePreviousStep}
            disabled={currentStepIndex === 0}
            data-testid="button-previous-step"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Previous
          </Button>
          <Button
            className="flex-1 bg-emergency hover:bg-red-700 py-4"
            onClick={handleNextStep}
            disabled={currentStepIndex === totalSteps - 1}
            data-testid="button-next-step"
          >
            Next Step
            <ArrowLeft className="ml-2 w-4 h-4 rotate-180" />
          </Button>
        </div>

        {/* Voice Controls */}
        <div className="flex justify-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white border-blue-600"
            onClick={handleRepeatStep}
            data-testid="button-repeat-step"
          >
            🔁 Repeat
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="bg-green-600 hover:bg-green-700 text-white border-green-600"
            onClick={() => currentStep && speak(currentStep.audioText)}
            data-testid="button-play-audio"
          >
            ▶️ Play Audio
          </Button>
        </div>
      </div>
    </div>
  );
}
