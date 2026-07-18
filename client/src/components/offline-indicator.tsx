import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Wifi, X } from "lucide-react";

interface OfflineIndicatorProps {
  isOffline: boolean;
}

export default function OfflineIndicator({ isOffline }: OfflineIndicatorProps) {
  const [isDismissed, setIsDismissed] = useState(false);

  if (!isOffline || isDismissed) {
    return null;
  }

  return (
    <Alert 
      className={`fixed bottom-4 left-4 right-4 bg-warning text-black shadow-lg transform transition-transform duration-300 ${
        isOffline && !isDismissed ? 'translate-y-0' : 'translate-y-full'
      }`}
      data-testid="offline-indicator"
    >
      <Wifi className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <div className="flex-1" data-testid="offline-indicator-content">
          <div className="font-semibold">Working Offline</div>
          <div className="text-sm opacity-80">All emergency guides are available</div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsDismissed(true)}
          className="ml-3 p-1 hover:bg-yellow-200"
          data-testid="button-dismiss-offline-indicator"
        >
          <X className="w-4 h-4" />
        </Button>
      </AlertDescription>
    </Alert>
  );
}
