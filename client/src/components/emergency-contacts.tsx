import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Shield, AlertTriangle, HeartHandshake } from "lucide-react";
import type { EmergencyContact } from "@shared/schema";

export default function EmergencyContacts() {
  const { data: contacts } = useQuery<EmergencyContact[]>({
    queryKey: ["/api/emergency-contacts"],
  });

  const handleCall = (number: string, name: string) => {
    if (number === "911") {
      window.location.href = `tel:${number}`;
    } else {
      window.location.href = `tel:${number}`;
    }
  };

  const getContactColor = (type: string) => {
    switch (type) {
      case 'emergency':
        return 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-lg shadow-red-200';
      case 'poison':
        return 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-200';
      default:
        return 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 shadow-lg shadow-gray-200';
    }
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'emergency':
        return <Shield className="w-6 h-6" />;
      case 'poison':
        return <AlertTriangle className="w-6 h-6" />;
      default:
        return <HeartHandshake className="w-6 h-6" />;
    }
  };

  return (
    <div className="mx-4 mb-6" data-testid="emergency-contacts-section">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 rounded-t-xl border-t border-l border-r border-red-200 dark:border-red-800 p-6">
        <div className="flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 rounded-full p-3 shadow-md mr-4">
            <Phone className="w-6 h-6 text-emergency" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200" data-testid="text-emergency-contacts-title">
              Emergency Contacts
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Tap to call immediately
            </p>
          </div>
        </div>
      </div>

      {/* Contacts Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-b-xl border-b border-l border-r border-red-200 dark:border-red-800 p-6">
        <div className="grid gap-4" data-testid="contacts-list">
          {contacts?.map((contact, index) => (
            <Card 
              key={contact.id}
              className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              data-testid={`card-contact-${contact.id}`}
            >
              <Button
                className={`w-full h-auto p-0 text-left transition-all duration-300 border-0 rounded-lg ${getContactColor(contact.type)}`}
                onClick={() => handleCall(contact.number, contact.name)}
                data-testid={`button-call-${contact.id}`}
              >
                <div className="flex items-center p-6 w-full">
                  {/* Icon Section */}
                  <div className="bg-white bg-opacity-20 rounded-full p-4 mr-5">
                    {getContactIcon(contact.type)}
                  </div>
                  
                  {/* Content Section */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-white text-lg mb-1" data-testid={`text-contact-name-${contact.id}`}>
                          {contact.name}
                        </div>
                        <div className="text-white text-opacity-90 text-sm mb-2" data-testid={`text-contact-description-${contact.id}`}>
                          {contact.description}
                        </div>
                        {contact.number !== "911" && (
                          <div className="bg-white bg-opacity-20 rounded-full px-3 py-1 inline-block">
                            <span className="text-white text-sm font-medium" data-testid={`text-contact-number-${contact.id}`}>
                              {contact.number}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      {/* Call Action */}
                      <div className="bg-white bg-opacity-20 rounded-full p-3 ml-4">
                        <Phone className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </Button>
            </Card>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
          <div className="flex items-center justify-center text-center">
            <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2" />
            <p className="text-sm text-gray-600 dark:text-gray-400">
              These numbers work even when you're offline. Save them in your phone contacts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
