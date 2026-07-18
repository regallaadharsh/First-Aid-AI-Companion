import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mic, MicOff } from "lucide-react";
import { useVoiceSynthesis } from "@/hooks/use-voice-synthesis";

export default function VoiceControls() {
  const [isListening, setIsListening] = useState(false);
  const { speak } = useVoiceSynthesis();

  const handleToggleVoice = () => {
    setIsListening(!isListening);
    if (!isListening) {
      speak("Voice assistant activated. You can now receive audio guidance for first aid procedures.");
    }
  };

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3" data-testid="voice-controls-section">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Mic className="w-5 h-5 text-emergency" />
          <div>
            <h3 className="font-semibold text-gray-800" data-testid="text-voice-assistant-title">
              Voice Assistant
            </h3>
            <p className="text-sm text-gray-600" data-testid="text-voice-assistant-description">
              Tap to activate voice guidance
            </p>
          </div>
        </div>
        <Button
          className={`px-6 py-3 font-semibold transition-colors shadow-md ${
            isListening 
              ? 'bg-emergency hover:bg-red-700 text-white' 
              : 'bg-safety hover:bg-green-600 text-white'
          }`}
          onClick={handleToggleVoice}
          data-testid="button-toggle-voice-assistant"
        >
          {isListening ? <MicOff className="mr-2 w-4 h-4" /> : <Mic className="mr-2 w-4 h-4" />}
          {isListening ? 'Stop Voice' : 'Start Voice'}
        </Button>
      </div>
    </div>
  );
}
