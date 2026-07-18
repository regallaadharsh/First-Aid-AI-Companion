import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Clock } from "lucide-react";
import type { EmergencyType } from "@shared/schema";

interface EmergencyCategoriesProps {
  emergencyTypes?: EmergencyType[];
  isLoading: boolean;
}

export default function EmergencyCategories({ emergencyTypes, isLoading }: EmergencyCategoriesProps) {
  const [, setLocation] = useLocation();

  const handleEmergencySelect = (emergencyType: string) => {
    setLocation(`/emergency/${emergencyType}`);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'border-emergency hover:border-emergency';
      case 'urgent':
        return 'border-emergency hover:border-emergency';
      case 'important':
        return 'border-warning hover:border-warning';
      default:
        return 'border-gray-200 hover:border-gray-300';
    }
  };

  const getIconElement = (icon: string) => {
    const iconMap: { [key: string]: string } = {
      'fas fa-heart': '❤️',
      'fas fa-tint': '🩸',
      'fas fa-fire': '🔥',
      'fas fa-lungs': '🫁',
      'fas fa-bone': '🦴',
      'fas fa-brain': '🧠',
    };
    return iconMap[icon] || '⚕️';
  };

  if (isLoading) {
    return (
      <div className="px-4 py-6" data-testid="emergency-categories-loading">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Choose Emergency Type</h2>
        <div className="grid gap-4">
          {[...Array(6)].map((_, index) => (
            <Card key={index} className="p-6 animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="bg-gray-200 rounded-lg w-16 h-16"></div>
                <div className="flex-1">
                  <div className="bg-gray-200 h-6 w-3/4 rounded mb-2"></div>
                  <div className="bg-gray-200 h-4 w-1/2 rounded mb-2"></div>
                  <div className="bg-gray-200 h-3 w-1/3 rounded"></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6" data-testid="emergency-categories-section">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center" data-testid="text-choose-emergency">
        Choose Emergency Type
      </h2>
      
      <div className="grid gap-4 mb-6">
        {emergencyTypes?.map((emergency) => (
          <Card 
            key={emergency.id}
            className={`shadow-md hover:shadow-lg transition-all border-2 cursor-pointer ${getPriorityColor(emergency.priority)}`}
            onClick={() => handleEmergencySelect(emergency.id)}
            data-testid={`card-emergency-${emergency.id}`}
          >
            <div className="p-6">
              <div className="flex items-center space-x-4">
                <div className={`bg-opacity-10 rounded-lg w-16 h-16 flex items-center justify-center text-3xl
                  ${emergency.priority === 'critical' || emergency.priority === 'urgent' 
                    ? 'bg-emergency' 
                    : 'bg-warning'
                  }`}>
                  {getIconElement(emergency.icon)}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-1" data-testid={`text-emergency-name-${emergency.id}`}>
                    {emergency.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2" data-testid={`text-emergency-description-${emergency.id}`}>
                    {emergency.description}
                  </p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    <span data-testid={`text-emergency-time-${emergency.id}`}>
                      {emergency.priority === 'critical' ? 'Critical - Act immediately' :
                       emergency.priority === 'urgent' ? 'Urgent - Control quickly' :
                       'Important - Stabilize safely'}
                    </span>
                  </div>
                </div>
                <div className="text-2xl">→</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
