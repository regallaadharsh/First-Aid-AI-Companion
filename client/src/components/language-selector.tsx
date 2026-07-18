import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface LanguageSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
}

interface Language {
  code: string;
  name: string;
  description: string;
}

const languages: Language[] = [
  {
    code: "en",
    name: "English",
    description: "Emergency instructions in English"
  },
  {
    code: "es",
    name: "Español",
    description: "Instrucciones de emergencia en español"
  },
  {
    code: "fr",
    name: "Français",
    description: "Instructions d'urgence en français"
  },
  {
    code: "te",
    name: "తెలుగు",
    description: "అత్యవసర పరిస్థితుల సూచనలు తెలుగులో"
  }
];

export default function LanguageSelector({ 
  isOpen, 
  onClose, 
  currentLanguage, 
  onLanguageChange 
}: LanguageSelectorProps) {
  const handleLanguageSelect = (languageCode: string) => {
    onLanguageChange(languageCode);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose} data-testid="language-selector-modal">
      <DialogContent className="max-w-sm" data-testid="language-modal-content">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle data-testid="text-language-modal-title">Choose Language</DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              data-testid="button-close-language-modal"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-3" data-testid="language-options-list">
          {languages.map((language) => (
            <Button
              key={language.code}
              variant="outline"
              className={`w-full text-left p-4 h-auto justify-start ${
                currentLanguage === language.code 
                  ? 'border-emergency bg-red-50' 
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
              onClick={() => handleLanguageSelect(language.code)}
              data-testid={`button-language-${language.code}`}
            >
              <div>
                <div className="font-semibold" data-testid={`text-language-name-${language.code}`}>
                  {language.name}
                </div>
                <div className="text-sm text-gray-600" data-testid={`text-language-description-${language.code}`}>
                  {language.description}
                </div>
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
