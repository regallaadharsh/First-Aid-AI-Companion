import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import VoiceControls from "@/components/voice-controls";
import EmergencyCategories from "@/components/emergency-categories";
import EmergencyContacts from "@/components/emergency-contacts";
import LanguageSelector from "@/components/language-selector";
import OfflineIndicator from "@/components/offline-indicator";
import { HeartPulse, Globe, Wifi, WifiOff } from "lucide-react";
import type { EmergencyType } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useOfflineStatus } from "@/hooks/use-offline-status";
import { useLocation } from "wouter";

export default function Home() {
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("en");
  const isOffline = useOfflineStatus();
  const [, setLocation] = useLocation();

  const { data: emergencyTypes, isLoading } = useQuery<EmergencyType[]>({
    queryKey: ["/api/emergency-types"],
  });

  const handleEmergencyStart = () => {
    // Quick assessment - for now, navigate to CPR as the most critical
    setLocation("/emergency/cpr");
  };

  return (
    <div className="font-inter bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-emergency text-white sticky top-0 z-50 shadow-lg" data-testid="header-main">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3" data-testid="logo-section">
              <HeartPulse className="w-6 h-6" />
              <h1 className="text-lg font-bold">AI First Aid</h1>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2" data-testid="status-indicator">
                <div className={`w-3 h-3 rounded-full ${isOffline ? 'bg-warning' : 'bg-safety'}`} />
                <span className="text-sm font-medium">
                  {isOffline ? 'Offline Ready' : 'Online'}
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="bg-red-700 hover:bg-red-800 border-red-600 text-white"
                onClick={() => setShowLanguageModal(true)}
                data-testid="button-language-selector"
              >
                {currentLanguage.toUpperCase()} <Globe className="ml-1 w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Voice Controls */}
      <VoiceControls />

      {/* Emergency Quick Access */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 mx-4 mt-6 rounded-xl shadow-lg" data-testid="emergency-quick-access">
        <div className="p-6 text-center">
          <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <div className="text-3xl text-white">⚠️</div>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Emergency Now?</h2>
          <p className="text-red-100 mb-4">Get immediate step-by-step guidance</p>
          <Button
            className="bg-white text-emergency hover:bg-gray-100 px-8 py-4 text-lg font-bold w-full"
            onClick={handleEmergencyStart}
            data-testid="button-start-emergency"
          >
            ▶️ START EMERGENCY GUIDE
          </Button>
        </div>
      </div>

      {/* Emergency Categories */}
      <EmergencyCategories 
        emergencyTypes={emergencyTypes} 
        isLoading={isLoading}
      />

      {/* Emergency Contacts */}
      <EmergencyContacts />

      {/* Language Modal */}
      <LanguageSelector
        isOpen={showLanguageModal}
        onClose={() => setShowLanguageModal(false)}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
      />

      {/* Offline Indicator */}
      <OfflineIndicator isOffline={isOffline} />
    </div>
  );
}
