// Static emergency data for offline capability
export const emergencyData = {
  types: [
    {
      id: "cpr",
      name: "CPR & Heart Attack",
      description: "Chest compressions, rescue breathing",
      icon: "fas fa-heart",
      priority: "critical",
      estimatedTime: "2-3 minutes"
    },
    {
      id: "bleeding",
      name: "Severe Bleeding",
      description: "Control bleeding, apply pressure",
      icon: "fas fa-tint",
      priority: "urgent",
      estimatedTime: "1-2 minutes"
    },
    {
      id: "burns",
      name: "Burns Treatment",
      description: "Cool burns, prevent infection",
      icon: "fas fa-fire",
      priority: "important",
      estimatedTime: "3-5 minutes"
    },
    {
      id: "choking",
      name: "Choking",
      description: "Clear airway, Heimlich maneuver",
      icon: "fas fa-lungs",
      priority: "critical",
      estimatedTime: "1-2 minutes"
    },
    {
      id: "fractures",
      name: "Broken Bones",
      description: "Immobilize, support injured area",
      icon: "fas fa-bone",
      priority: "important",
      estimatedTime: "5-10 minutes"
    },
    {
      id: "seizures",
      name: "Seizures",
      description: "Keep safe, time duration",
      icon: "fas fa-brain",
      priority: "important",
      estimatedTime: "2-5 minutes"
    }
  ],
  
  contacts: [
    {
      id: "911",
      name: "Emergency Services",
      number: "911",
      description: "Medical Emergency",
      type: "emergency",
      priority: 1
    },
    {
      id: "poison-control",
      name: "Poison Control",
      number: "1-800-222-1222",
      description: "Poison Control Center",
      type: "poison",
      priority: 2
    }
  ]
};
