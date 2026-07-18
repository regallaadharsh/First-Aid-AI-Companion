import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, CheckCircle } from "lucide-react";
import type { EmergencyStep } from "@shared/schema";

interface StepByStepGuideProps {
  step?: EmergencyStep;
  stepNumber: number;
  totalSteps: number;
}

export default function StepByStepGuide({ step, stepNumber, totalSteps }: StepByStepGuideProps) {
  if (!step) {
    return (
      <div className="p-6 text-center" data-testid="step-guide-empty">
        <p className="text-gray-600">No step data available</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6" data-testid="step-guide-content">
      {/* Current Step Display */}
      <Card className="bg-blue-50 border-l-4 border-blue-500 p-4" data-testid="current-step-card">
        <h3 className="text-xl font-bold text-blue-900 mb-2" data-testid="text-step-title">
          {step.title}
        </h3>
        <p className="text-blue-800 leading-relaxed" data-testid="text-step-description">
          {step.description}
        </p>
      </Card>

      {/* Visual Aid */}
      {step.visualHint && (
        <Card className="bg-gray-100 p-6 text-center" data-testid="visual-aid-card">
          <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-4 flex items-center justify-center">
            <div className="text-4xl">👋</div>
          </div>
          <p className="text-gray-600 font-medium" data-testid="text-visual-hint">
            {step.visualHint}
          </p>
        </Card>
      )}

      {/* Important Notes */}
      {step.warning && (
        <Alert className="bg-yellow-50 border-yellow-200" data-testid="warning-alert">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription>
            <h4 className="font-semibold text-yellow-800 mb-1">Important</h4>
            <p className="text-yellow-700 text-sm" data-testid="text-step-warning">
              {step.warning}
            </p>
          </AlertDescription>
        </Alert>
      )}

      {/* Equipment Needed */}
      {step.equipment && step.equipment.length > 0 && (
        <Card className="bg-green-50 border-green-200 p-4" data-testid="equipment-card">
          <h4 className="font-semibold text-green-800 mb-2 flex items-center">
            📦 What You Need
          </h4>
          <ul className="space-y-1" data-testid="equipment-list">
            {step.equipment.map((item, index) => (
              <li key={index} className="text-green-700 text-sm flex items-center">
                <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
