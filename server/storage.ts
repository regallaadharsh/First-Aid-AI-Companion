import { 
  type EmergencyType, 
  type EmergencyStep, 
  type Translation, 
  type EmergencyContact,
  type InsertEmergencyType,
  type InsertEmergencyStep,
  type InsertTranslation,
  type InsertEmergencyContact
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Emergency Types
  getEmergencyTypes(): Promise<EmergencyType[]>;
  getEmergencyType(id: string): Promise<EmergencyType | undefined>;
  createEmergencyType(emergencyType: InsertEmergencyType): Promise<EmergencyType>;

  // Emergency Steps
  getEmergencySteps(emergencyTypeId: string): Promise<EmergencyStep[]>;
  getEmergencyStep(id: string): Promise<EmergencyStep | undefined>;
  createEmergencyStep(step: InsertEmergencyStep): Promise<EmergencyStep>;

  // Translations
  getTranslations(language: string): Promise<Translation[]>;
  getTranslation(language: string, key: string): Promise<Translation | undefined>;
  createTranslation(translation: InsertTranslation): Promise<Translation>;

  // Emergency Contacts
  getEmergencyContacts(): Promise<EmergencyContact[]>;
  createEmergencyContact(contact: InsertEmergencyContact): Promise<EmergencyContact>;
}

export class MemStorage implements IStorage {
  private emergencyTypes: Map<string, EmergencyType>;
  private emergencySteps: Map<string, EmergencyStep>;
  private translations: Map<string, Translation>;
  private emergencyContacts: Map<string, EmergencyContact>;

  constructor() {
    this.emergencyTypes = new Map();
    this.emergencySteps = new Map();
    this.translations = new Map();
    this.emergencyContacts = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize emergency types
    const types: EmergencyType[] = [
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
      },
      {
        id: "snake-bites",
        name: "Snake Bites",
        description: "Emergency snake bite treatment",
        icon: "fas fa-shield",
        priority: "critical",
        estimatedTime: "2-5 minutes"
      },
      {
        id: "heart-attack",
        name: "Heart Attack",
        description: "Heart attack emergency response",
        icon: "fas fa-heart-pulse",
        priority: "critical",
        estimatedTime: "1-3 minutes"
      },
      {
        id: "childbirth",
        name: "Emergency Childbirth",
        description: "Emergency delivery assistance",
        icon: "fas fa-baby",
        priority: "urgent", 
        estimatedTime: "10-30 minutes"
      }
    ];

    types.forEach(type => this.emergencyTypes.set(type.id, type));

    // Initialize emergency steps for all emergency types
    const allSteps: EmergencyStep[] = [
      // CPR Steps
      {
        id: "cpr-1",
        emergencyTypeId: "cpr",
        stepNumber: 1,
        title: "Check Responsiveness",
        description: "Tap the person's shoulders firmly and shout 'Are you okay?' If they don't respond, they may need CPR.",
        visualHint: "Tap shoulders firmly",
        warning: "If the person is conscious but having chest pain, help them sit comfortably and call 911 immediately.",
        equipment: ["Your hands (no equipment needed)", "Hard, flat surface"],
        audioText: "First, check if the person is responsive. Tap their shoulders firmly and shout 'Are you okay?' If they don't respond, continue to the next step."
      },
      {
        id: "cpr-2",
        emergencyTypeId: "cpr",
        stepNumber: 2,
        title: "Call for Help",
        description: "Call 911 immediately or have someone else do it. If available, ask someone to find an AED (automated external defibrillator).",
        visualHint: "Phone 911",
        warning: "Do not leave the person alone unless absolutely necessary to get help.",
        equipment: ["Phone", "AED if available"],
        audioText: "Call 911 immediately. If others are present, have someone else call while you stay with the person. Ask for an AED if available."
      },
      {
        id: "cpr-3",
        emergencyTypeId: "cpr",
        stepNumber: 3,
        title: "Position the Person",
        description: "Place the person on their back on a firm, flat surface. Tilt their head back slightly by lifting their chin.",
        visualHint: "Flat on back, chin lifted",
        warning: "Be careful with neck injuries. If you suspect spinal injury, try to keep the head and neck aligned.",
        equipment: ["Hard, flat surface"],
        audioText: "Place the person on their back on a firm surface. Gently tilt their head back by lifting their chin to open the airway."
      },
      {
        id: "cpr-4",
        emergencyTypeId: "cpr",
        stepNumber: 4,
        title: "Hand Position",
        description: "Place the heel of one hand on the center of the chest between the nipples. Place your other hand on top, interlacing your fingers.",
        visualHint: "Hands on center chest",
        warning: "Keep your fingers raised so only the heel of your hand touches the chest.",
        equipment: ["Your hands"],
        audioText: "Place the heel of one hand on the center of the chest, between the nipples. Place your other hand on top and interlace your fingers."
      },
      {
        id: "cpr-5",
        emergencyTypeId: "cpr",
        stepNumber: 5,
        title: "Chest Compressions",
        description: "Push hard and fast at least 2 inches deep. Let the chest return to normal position between compressions. Count out loud: '1 and 2 and 3...'",
        visualHint: "Push 2 inches deep",
        warning: "Don't stop compressions for more than 10 seconds. Keep your arms straight and use your body weight.",
        equipment: ["Your hands", "Count to 30"],
        audioText: "Push hard and fast at least 2 inches deep. Count out loud and let the chest return completely between compressions. Do 30 compressions."
      },

      // Severe Bleeding Steps
      {
        id: "bleeding-1",
        emergencyTypeId: "bleeding",
        stepNumber: 1,
        title: "Apply Direct Pressure",
        description: "Place a clean cloth or your hands directly on the wound. Press down firmly and continuously. Don't lift to check - keep pressure constant.",
        visualHint: "Press firmly on wound",
        warning: "Do not remove cloth even if it becomes soaked with blood. Add more cloth on top.",
        equipment: ["Clean cloth or towel", "Gloves if available"],
        audioText: "Apply direct pressure to the wound with a clean cloth. Press firmly and don't lift to check. Keep constant pressure."
      },
      {
        id: "bleeding-2",
        emergencyTypeId: "bleeding",
        stepNumber: 2,
        title: "Elevate if Possible",
        description: "If the injury is on an arm or leg, raise it above the level of the heart while maintaining pressure. This helps reduce blood flow to the area.",
        visualHint: "Raise injured limb up",
        warning: "Don't elevate if you suspect a broken bone.",
        equipment: ["Pillow or support"],
        audioText: "If the bleeding is on an arm or leg, raise it above heart level while keeping pressure on the wound."
      },
      {
        id: "bleeding-3",
        emergencyTypeId: "bleeding",
        stepNumber: 3,
        title: "Apply Bandage",
        description: "Once bleeding slows, secure the cloth with a bandage or tape. Keep the bandage snug but not so tight it cuts off circulation.",
        visualHint: "Wrap bandage securely",
        warning: "Check fingers and toes for blue color or numbness - loosen if needed.",
        equipment: ["Bandage or tape"],
        audioText: "Secure the cloth with a bandage. Make it snug but check that fingers and toes stay pink and can move."
      },

      // Burns Treatment Steps
      {
        id: "burns-1",
        emergencyTypeId: "burns",
        stepNumber: 1,
        title: "Stop the Burning",
        description: "Remove from heat source immediately. For fire: stop, drop, and roll. For hot liquids: remove clothing if not stuck to skin. For chemicals: flush with water.",
        visualHint: "Remove from danger",
        warning: "Don't try to remove clothing that's stuck to the burn.",
        equipment: ["Water source"],
        audioText: "First, get away from what caused the burn. If clothes are on fire, stop, drop to ground, and roll to put out flames."
      },
      {
        id: "burns-2",
        emergencyTypeId: "burns",
        stepNumber: 2,
        title: "Cool the Burn",
        description: "Run cool (not ice cold) water over the burn for 10-20 minutes. This stops the burning process and reduces pain.",
        visualHint: "Pour cool water over burn",
        warning: "Don't use ice, butter, or home remedies. Only cool water.",
        equipment: ["Cool water"],
        audioText: "Run cool water over the burn for 10 to 20 minutes. This stops further damage and reduces pain. Don't use ice."
      },
      {
        id: "burns-3",
        emergencyTypeId: "burns",
        stepNumber: 3,
        title: "Cover and Protect",
        description: "Cover with a clean, dry cloth. Don't break blisters. For large burns, cover and get medical help immediately.",
        visualHint: "Cover with clean cloth",
        warning: "Don't pop blisters or apply ointments to severe burns.",
        equipment: ["Clean cloth or sterile gauze"],
        audioText: "Cover the burn with a clean, dry cloth. Don't break any blisters that form. For large burns, seek medical help immediately."
      },

      // Choking Steps
      {
        id: "choking-1",
        emergencyTypeId: "choking",
        stepNumber: 1,
        title: "Check if Person Can Speak",
        description: "Ask 'Are you choking?' If they can speak, cough, or breathe, encourage them to keep coughing. If they can't speak or breathe, begin rescue measures.",
        visualHint: "Ask if they can speak",
        warning: "If they can make noise, don't interfere - let them cough.",
        equipment: ["None needed"],
        audioText: "Ask the person if they are choking. If they can speak or cough, encourage them to keep coughing to clear the blockage."
      },
      {
        id: "choking-2",
        emergencyTypeId: "choking",
        stepNumber: 2,
        title: "Give Back Blows",
        description: "Stand behind them and lean them forward. Give 5 sharp blows between the shoulder blades with the heel of your hand.",
        visualHint: "Hit between shoulder blades",
        warning: "Use firm, sharp blows - not gentle pats.",
        equipment: ["Your hands"],
        audioText: "Lean the person forward and give 5 sharp blows between their shoulder blades with the heel of your hand."
      },
      {
        id: "choking-3",
        emergencyTypeId: "choking",
        stepNumber: 3,
        title: "Abdominal Thrusts (Heimlich)",
        description: "If back blows don't work, stand behind them. Place your fist above their navel, cover with other hand, and give 5 quick upward thrusts.",
        visualHint: "Push up under ribs",
        warning: "Don't do this on pregnant women or babies under 1 year.",
        equipment: ["Your hands"],
        audioText: "Place your fist just above their navel. Cover with your other hand and give 5 quick upward thrusts into their abdomen."
      },

      // Snake Bite Steps
      {
        id: "snake-bites-1",
        emergencyTypeId: "snake-bites",
        stepNumber: 1,
        title: "Get to Safety",
        description: "Move away from the snake immediately. Don't try to catch or kill it. If safe to do so, try to remember what it looked like for medical help.",
        visualHint: "Move away from snake",
        warning: "Dead snakes can still bite for up to an hour after death.",
        equipment: ["None needed"],
        audioText: "Move away from the snake immediately. Don't try to catch it. Remember what it looked like to tell medical help."
      },
      {
        id: "snake-bites-2",
        emergencyTypeId: "snake-bites",
        stepNumber: 2,
        title: "Keep Calm and Still",
        description: "Try to stay calm. Sit or lie down and keep the bitten area below heart level. Remove jewelry near the bite before swelling starts.",
        visualHint: "Sit down, keep bite low",
        warning: "Don't run or panic - this spreads venom faster.",
        equipment: ["None needed"],
        audioText: "Stay calm and still. Sit down and keep the bite area lower than your heart. Take off rings or tight items near the bite."
      },
      {
        id: "snake-bites-3",
        emergencyTypeId: "snake-bites",
        stepNumber: 3,
        title: "Clean and Mark",
        description: "Gently clean the bite with water if available. Mark the edge of swelling with a pen every 15 minutes to track spread.",
        visualHint: "Clean and mark swelling",
        warning: "Don't cut the bite, suck out venom, or apply ice or tourniquets.",
        equipment: ["Water", "Pen or marker"],
        audioText: "Gently clean the bite area. Mark the edge of any swelling every 15 minutes to track how it spreads."
      },

      // Fracture Steps
      {
        id: "fractures-1",
        emergencyTypeId: "fractures",
        stepNumber: 1,
        title: "Don't Move the Person",
        description: "Unless they're in immediate danger, don't move someone with a suspected broken bone. Movement can cause more damage.",
        visualHint: "Keep person still",
        warning: "If spine or neck might be injured, absolutely don't move them.",
        equipment: ["None needed"],
        audioText: "Don't move the person unless they're in immediate danger. Movement can make a broken bone worse."
      },
      {
        id: "fractures-2",
        emergencyTypeId: "fractures",
        stepNumber: 2,
        title: "Support and Immobilize",
        description: "Support the broken area above and below the injury. Use whatever you have - sticks, magazines, pillows - to create a splint.",
        visualHint: "Support above and below break",
        warning: "Don't try to straighten the bone or push it back in place.",
        equipment: ["Sticks, magazines, or pillows", "Cloth or tape"],
        audioText: "Support the broken area above and below the injury. Use magazines, sticks, or pillows to keep it from moving."
      },
      {
        id: "fractures-3",
        emergencyTypeId: "fractures",
        stepNumber: 3,
        title: "Apply Cold and Elevate",
        description: "Apply ice wrapped in cloth to reduce swelling. If it's an arm or leg, raise it higher than the heart if possible.",
        visualHint: "Ice and elevate limb",
        warning: "Don't put ice directly on skin - always wrap it in cloth first.",
        equipment: ["Ice or cold pack", "Cloth"],
        audioText: "Apply ice wrapped in a cloth to reduce swelling. If possible, raise an injured arm or leg above heart level."
      },

      // Seizure Steps
      {
        id: "seizures-1",
        emergencyTypeId: "seizures",
        stepNumber: 1,
        title: "Keep Them Safe",
        description: "Move objects away from the person. Place something soft under their head. Don't hold them down or put anything in their mouth.",
        visualHint: "Clear area, cushion head",
        warning: "NEVER put anything in their mouth - they won't swallow their tongue.",
        equipment: ["Pillow or soft item"],
        audioText: "Clear the area around them and put something soft under their head. Don't hold them down or put anything in their mouth."
      },
      {
        id: "seizures-2",
        emergencyTypeId: "seizures",
        stepNumber: 2,
        title: "Time the Seizure",
        description: "Look at a clock and time how long the seizure lasts. Most seizures stop on their own within 1-2 minutes.",
        visualHint: "Watch clock, time seizure",
        warning: "Call 911 if seizure lasts more than 5 minutes.",
        equipment: ["Watch or phone"],
        audioText: "Time the seizure with a watch or phone. Most seizures stop by themselves within 1 to 2 minutes."
      },
      {
        id: "seizures-3",
        emergencyTypeId: "seizures",
        stepNumber: 3,
        title: "Recovery Position",
        description: "After the seizure stops, turn them on their side to help them breathe. Stay with them as they recover - they may be confused.",
        visualHint: "Turn on side",
        warning: "Don't give them food or water until they're fully alert.",
        equipment: ["None needed"],
        audioText: "When the seizure stops, gently turn them on their side to help breathing. Stay with them as they recover."
      },

      // Heart Attack Steps
      {
        id: "heart-attack-1",
        emergencyTypeId: "heart-attack",
        stepNumber: 1,
        title: "Call 911 Immediately",
        description: "Call emergency services right away. Don't wait to see if symptoms get better. Time is critical with heart attacks.",
        visualHint: "Call 911 now",
        warning: "Don't drive them to hospital yourself - ambulance has life-saving equipment.",
        equipment: ["Phone"],
        audioText: "Call 911 immediately. Don't wait to see if symptoms improve. Every minute counts with a heart attack."
      },
      {
        id: "heart-attack-2",
        emergencyTypeId: "heart-attack",
        stepNumber: 2,
        title: "Give Aspirin if Available",
        description: "If the person is conscious and not allergic to aspirin, give them one regular aspirin to chew slowly. This helps prevent blood clots.",
        visualHint: "Give aspirin to chew",
        warning: "Don't give aspirin if they're allergic or unconscious.",
        equipment: ["Aspirin (if available)"],
        audioText: "If they're awake and not allergic to aspirin, give them one regular aspirin to chew slowly."
      },
      {
        id: "heart-attack-3",
        emergencyTypeId: "heart-attack",
        stepNumber: 3,
        title: "Position for Comfort",
        description: "Help them sit upright or in a position that's comfortable for breathing. Loosen tight clothing around the neck and chest.",
        visualHint: "Sit upright, loosen clothes",
        warning: "If they become unconscious, be prepared to start CPR.",
        equipment: ["None needed"],
        audioText: "Help them sit in a comfortable position for breathing. Loosen tight clothing around their neck and chest."
      },

      // Emergency Childbirth Steps
      {
        id: "childbirth-1",
        emergencyTypeId: "childbirth",
        stepNumber: 1,
        title: "Prepare Clean Area",
        description: "Find the cleanest area possible. Wash your hands if water is available. Gather clean towels, sheets, or cloth.",
        visualHint: "Clean hands and area",
        warning: "Don't try to delay birth - if baby is coming, help it happen safely.",
        equipment: ["Clean towels", "Clean water if available"],
        audioText: "Find a clean area and wash your hands if possible. Gather clean towels or cloth to help with the delivery."
      },
      {
        id: "childbirth-2",
        emergencyTypeId: "childbirth",
        stepNumber: 2,
        title: "Support the Baby",
        description: "As the baby's head comes out, support it gently with your hands. Don't pull - let the baby come naturally.",
        visualHint: "Support baby's head gently",
        warning: "Never pull on the baby or cord. Let nature do the work.",
        equipment: ["Your clean hands"],
        audioText: "Support the baby's head gently with your hands as it comes out. Don't pull - just guide and support."
      },
      {
        id: "childbirth-3",
        emergencyTypeId: "childbirth",
        stepNumber: 3,
        title: "Clear Airway and Warmth",
        description: "Clear baby's mouth and nose gently. Wrap baby in clean, dry cloth immediately to keep warm. Place baby on mother's chest skin-to-skin.",
        visualHint: "Clear airway, wrap baby",
        warning: "Don't cut the cord unless medical help is hours away.",
        equipment: ["Clean cloth or towel"],
        audioText: "Gently clear the baby's mouth and nose. Wrap the baby in clean, dry cloth and place on mother's chest for warmth."
      }
    ];

    allSteps.forEach(step => this.emergencySteps.set(step.id, step));

    // Initialize emergency contacts
    const contacts: EmergencyContact[] = [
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
    ];

    contacts.forEach(contact => this.emergencyContacts.set(contact.id, contact));

    // Initialize Telugu translations
    const teluguTranslations: Translation[] = [
      // Emergency Type Names in Telugu
      {
        id: "te-emergency-cpr",
        language: "te", 
        key: "emergency.cpr.name",
        value: "సిపిఆర్ & గుండెపోటు"
      },
      {
        id: "te-emergency-bleeding",
        language: "te",
        key: "emergency.bleeding.name", 
        value: "తీవ్రమైన రక్తస్రావం"
      },
      {
        id: "te-emergency-burns",
        language: "te",
        key: "emergency.burns.name",
        value: "కాలిన గాయాల చికిత్స"
      },
      {
        id: "te-emergency-choking",
        language: "te",
        key: "emergency.choking.name",
        value: "ఊపిరాడక పోవుట"
      },
      {
        id: "te-emergency-fractures",
        language: "te", 
        key: "emergency.fractures.name",
        value: "ఎముక విరిగిపోవుట"
      },
      {
        id: "te-emergency-seizures",
        language: "te",
        key: "emergency.seizures.name", 
        value: "మూర్ఛ వ్యాధి"
      },

      // CPR Steps in Telugu
      {
        id: "te-cpr-1-title",
        language: "te",
        key: "step.cpr.1.title",
        value: "స్పందన పరీక్షించండి"
      },
      {
        id: "te-cpr-1-desc",
        language: "te", 
        key: "step.cpr.1.description",
        value: "వ్యక్తి భుజాలను గట్టిగా తట్టి 'మీరు బాగున్నారా?' అని అడగండి. వారు స్పందించకపోతే, సిపిఆర్ అవసరం కావచ్చు."
      },
      {
        id: "te-cpr-1-audio",
        language: "te",
        key: "step.cpr.1.audio", 
        value: "మొదట, వ్యక్తి స్పందిస్తున్నారో లేదో చూడండి. వారి భుజాలను గట్టిగా తట్టి 'మీరు బాగున్నారా?' అని అడగండి. వారు స్పందించకపోతే, తదుపరి దశకు వెళ్లండి."
      },
      {
        id: "te-cpr-2-title",
        language: "te",
        key: "step.cpr.2.title",
        value: "సహాయం కోసం కాల్ చేయండి"
      },
      {
        id: "te-cpr-2-desc",
        language: "te",
        key: "step.cpr.2.description", 
        value: "వెంటనే 108కు కాల్ చేయండి లేదా మరొకరిని చేయమని అడగండి. అందుబాటులో ఉంటే, AED కోసం ఎవరైనా వెతకమని అడగండి."
      },
      {
        id: "te-cpr-2-audio",
        language: "te",
        key: "step.cpr.2.audio",
        value: "వెంటనే 108కు కాల్ చేయండి. ఇతరులు అక్కడ ఉంటే, మీరు వ్యక్తితో ఉండగా మరొకరిని కాల్ చేయమని అడగండి. అందుబాటులో ఉంటే AED కోసం అడగండి."
      },
      {
        id: "te-cpr-3-title", 
        language: "te",
        key: "step.cpr.3.title",
        value: "వ్యక్తిని స్థిరంగా ఉంచండి"
      },
      {
        id: "te-cpr-3-desc",
        language: "te",
        key: "step.cpr.3.description",
        value: "వ్యక్తిని గట్టి, చదునైన ఉపరితలంపై వెనుకవైపు పడుకోబెట్టండి. గడ్డం పైకెత్తి తలను కొంచెం వెనుకకు వంపండి."
      },
      {
        id: "te-cpr-3-audio",
        language: "te", 
        key: "step.cpr.3.audio",
        value: "వ్యక్తిని గట్టి ఉపరితలంపై వెనుకవైపు పడుకోబెట్టండి. గడ్డం పైకెత్తి వాయుమార్గం తెరవడానికి తలను మెల్లగా వెనుకకు వంపండి."
      },

      // Bleeding Steps in Telugu  
      {
        id: "te-bleeding-1-title",
        language: "te",
        key: "step.bleeding.1.title", 
        value: "ప్రత్యక్ష ఒత్తిడి వేయండి"
      },
      {
        id: "te-bleeding-1-desc",
        language: "te",
        key: "step.bleeding.1.description",
        value: "గాయంపై నేరుగా శుభ్రమైన గుడ్డ లేదా మీ చేతులను ఉంచండి. గట్టిగా మరియు నిరంతరం నొక్కండి. తనిఖీ చేయడానికి పైకెత్తవద్దు."
      },
      {
        id: "te-bleeding-1-audio",
        language: "te",
        key: "step.bleeding.1.audio",
        value: "శుభ్రమైన గుడ్డతో గాయంపై ప్రత్యక్ష ఒత్తిడి వేయండి. గట్టిగా నొక్కండి మరియు తనిఖీ చేయడానికి పైకెత్తవద్దు. నిరంతర ఒత్తిడి ఉంచండి."
      },
      {
        id: "te-bleeding-2-title",
        language: "te", 
        key: "step.bleeding.2.title",
        value: "వీలైనంత ఎత్తుగా ఉంచండి"
      },
      {
        id: "te-bleeding-2-desc", 
        language: "te",
        key: "step.bleeding.2.description",
        value: "గాయం చేయి లేదా కాలుపై ఉంటే, ఒత్తిడి కొనసాగిస్తూ దానిని గుండె స్థాయికి మించి పైకెత్తండి. ఇది ఆ ప్రాంతానికి రక్త ప్రవాహాన్ని తగ్గిస్తుంది."
      },
      {
        id: "te-bleeding-2-audio",
        language: "te",
        key: "step.bleeding.2.audio", 
        value: "రక్తస్రావం చేయి లేదా కాలుపై ఉంటే, గాయంపై ఒత్తిడి ఉంచుతూ దానిని గుండె స్థాయికి మించి పైకెత్తండి."
      },

      // Burns Steps in Telugu
      {
        id: "te-burns-1-title",
        language: "te",
        key: "step.burns.1.title",
        value: "కాలిన ప్రక్రియను ఆపండి"  
      },
      {
        id: "te-burns-1-desc",
        language: "te",
        key: "step.burns.1.description",
        value: "వేడిమి మూలం నుండి వెంటనే దూరం చేయండి. అగ్ని: ఆపండి, పడండి, దొర్లండి. వేడిని ద్రవాలు: చర్మంకు అంటకుండా ఉంటే దుస్తులు తీయండి."
      },
      {
        id: "te-burns-1-audio", 
        language: "te",
        key: "step.burns.1.audio",
        value: "మొదట, కాలిన కారణం నుండి దూరం అవ్వండి. దుస్తులకు మంట అంటుకుంటే, ఆపండి, నేలపై పడండి మరియు మంటలు ఆర్పడానికి దొర్లండి."
      },
      {
        id: "te-burns-2-title",
        language: "te", 
        key: "step.burns.2.title",
        value: "కాలిన గాయాన్ని చల్లార్చండి"
      },
      {
        id: "te-burns-2-desc",
        language: "te",
        key: "step.burns.2.description", 
        value: "కాలిన గాయంపై చల్లని (మంచు చల్లని కాదు) నీరు 10-20 నిమిషాలు పోయండి. ఇది కాలిన ప్రక్రియను ఆపి నొప్పిని తగ్గిస్తుంది."
      },
      {
        id: "te-burns-2-audio",
        language: "te",
        key: "step.burns.2.audio",
        value: "కాలిన గాయంపై 10 నుండి 20 నిమిషాలు చల్లని నీరు పోయండి. ఇది మరింత దెబ్బను ఆపి నొప్పిని తగ్గిస్తుంది. మంచు వాడవద్దు."
      },

      // Choking Steps in Telugu
      {
        id: "te-choking-1-title",
        language: "te", 
        key: "step.choking.1.title",
        value: "వ్యక్తి మాట్లాడగలరో చూడండి"
      },
      {
        id: "te-choking-1-desc",
        language: "te",
        key: "step.choking.1.description",
        value: "'మీకు ఊపిరాడకపోతున్నదా?' అని అడగండి. వారు మాట్లాడగలిగితే, దగ్గుతూ లేదా ఊపిరాడుతూ ఉంటే, వారిని దగ్గమని ప్రోత్సహించండి."
      },
      {
        id: "te-choking-1-audio",
        language: "te", 
        key: "step.choking.1.audio",
        value: "వ్యక్తిని ఊపిరాడకపోతున్నదా అని అడగండి. వారు మాట్లాడగలిగితే లేదా దగ్గగలిగితే, అడ్డంకిని తొలగించడానికి వారిని దగ్గమని ప్రోత్సహించండి."
      },
      {
        id: "te-choking-2-title",
        language: "te",
        key: "step.choking.2.title", 
        value: "వెనుక వైపు కొట్టండి"
      },
      {
        id: "te-choking-2-desc",
        language: "te",
        key: "step.choking.2.description",
        value: "వారి వెనుక నిలబడి వారిని ముందుకు వంపించండి. మీ చేతి మడమతో భుజాల మధ్య 5 పదునైన దెబ్బలు కొట్టండి."
      },
      {
        id: "te-choking-2-audio", 
        language: "te",
        key: "step.choking.2.audio",
        value: "వ్యక్తిని ముందుకు వంపించి, మీ చేతి మడమతో వారి భుజాల మధ్య 5 పదునైన దెబ్బలు కొట్టండి."
      },

      // Fracture Steps in Telugu
      {
        id: "te-fractures-1-title", 
        language: "te",
        key: "step.fractures.1.title",
        value: "వ్యక్తిని కదపవద్దు"
      },
      {
        id: "te-fractures-1-desc",
        language: "te", 
        key: "step.fractures.1.description",
        value: "వారు తక్షణ ప్రమాదంలో లేకుంటే, విరిగిన ఎముక అనుమానం ఉన్న వ్యక్తిని కదపవద్దు. కదలిక మరింత దెబ్బ తేవచ్చు."
      },
      {
        id: "te-fractures-1-audio",
        language: "te",
        key: "step.fractures.1.audio", 
        value: "వ్యక్తి తక్షణ ప్రమాదంలో లేకుంటే వారిని కదపవద్దు. కదలిక విరిగిన ఎముకను మరింత దెబ్బతీస్తుంది."
      },
      {
        id: "te-fractures-2-title",
        language: "te",
        key: "step.fractures.2.title",
        value: "మద్దతు ఇచ్చి కదలకుండా చేయండి"
      },
      {
        id: "te-fractures-2-desc", 
        language: "te",
        key: "step.fractures.2.description",
        value: "గాయానికి పైన మరియు కిందన విరిగిన ప్రాంతానికి మద్దతు ఇవ్వండి. మీ దగ్గర ఉన్నవి - కర్రలు, మ్యాగజైన్లు, దిండ్లు - స్ప్లింట్ చేయడానికి వాడండి."
      },
      {
        id: "te-fractures-2-audio",
        language: "te", 
        key: "step.fractures.2.audio", 
        value: "గాయానికి పైన మరియు కిందన విరిగిన ప్రాంతానికి మద్దతు ఇవ్వండి. మ్యాగజైన్లు, కర్రలు లేదా దిండ్లు వాడి దానిని కదలకుండా ఉంచండి."
      },

      // Seizure Steps in Telugu  
      {
        id: "te-seizures-1-title",
        language: "te",
        key: "step.seizures.1.title",
        value: "వారిని సురక్షితంగా ఉంచండి"
      },
      {
        id: "te-seizures-1-desc", 
        language: "te",
        key: "step.seizures.1.description",
        value: "వ్యక్తి చుట్టూ ఉన్న వస్తువులను దూరం చేయండి. వారి తల కిందకు మృదువైన దేనినైనా ఉంచండి. వారిని పట్టుకోవద్దు లేదా నోటిలో ఏదైనా పెట్టవద్దు."
      },
      {
        id: "te-seizures-1-audio",
        language: "te", 
        key: "step.seizures.1.audio", 
        value: "వారి చుట్టూ ఉన్న ప్రాంతాన్ని క్లియర్ చేసి వారి తల కిందకు మృదువైన దేనినైనా ఉంచండి. వారిని పట్టుకోవద్దు లేదా వారి నోటిలో ఏదైనా పెట్టవద్దు."
      },
      {
        id: "te-seizures-2-title",
        language: "te",
        key: "step.seizures.2.title", 
        value: "మూర్ఛకు సమయం కొలవండి"
      },
      {
        id: "te-seizures-2-desc",
        language: "te", 
        key: "step.seizures.2.description",
        value: "గడియారం చూసి మూర్ఛ ఎంత సేపు కొనసాగుతుందో కొలవండి. చాలా మూర్ఛలు 1-2 నిమిషాలలో తానే ఆగిపోతాయి."
      },
      {
        id: "te-seizures-2-audio", 
        language: "te",
        key: "step.seizures.2.audio",
        value: "గడియారం లేదా ఫోన్‌తో మూర్ఛకు సమయం కొలవండి. చాలా మూర్ఛలు 1 నుండి 2 నిమిషాలలో తానే ఆగిపోతాయి."
      }
    ];

    teluguTranslations.forEach(translation => this.translations.set(translation.id, translation));
  }

  async getEmergencyTypes(): Promise<EmergencyType[]> {
    return Array.from(this.emergencyTypes.values());
  }

  async getEmergencyType(id: string): Promise<EmergencyType | undefined> {
    return this.emergencyTypes.get(id);
  }

  async createEmergencyType(insertType: InsertEmergencyType): Promise<EmergencyType> {
    const id = randomUUID();
    const emergencyType: EmergencyType = { ...insertType, id };
    this.emergencyTypes.set(id, emergencyType);
    return emergencyType;
  }

  async getEmergencySteps(emergencyTypeId: string): Promise<EmergencyStep[]> {
    return Array.from(this.emergencySteps.values())
      .filter(step => step.emergencyTypeId === emergencyTypeId)
      .sort((a, b) => a.stepNumber - b.stepNumber);
  }

  async getEmergencyStep(id: string): Promise<EmergencyStep | undefined> {
    return this.emergencySteps.get(id);
  }

  async createEmergencyStep(insertStep: InsertEmergencyStep): Promise<EmergencyStep> {
    const id = randomUUID();
    const step: EmergencyStep = { 
      ...insertStep, 
      id,
      visualHint: insertStep.visualHint ?? null,
      warning: insertStep.warning ?? null,
      equipment: insertStep.equipment ? [...insertStep.equipment] : null
    };
    this.emergencySteps.set(id, step);
    return step;
  }

  async getTranslations(language: string): Promise<Translation[]> {
    return Array.from(this.translations.values())
      .filter(translation => translation.language === language);
  }

  async getTranslation(language: string, key: string): Promise<Translation | undefined> {
    return Array.from(this.translations.values())
      .find(translation => translation.language === language && translation.key === key);
  }

  async createTranslation(insertTranslation: InsertTranslation): Promise<Translation> {
    const id = randomUUID();
    const translation: Translation = { ...insertTranslation, id };
    this.translations.set(id, translation);
    return translation;
  }

  async getEmergencyContacts(): Promise<EmergencyContact[]> {
    return Array.from(this.emergencyContacts.values())
      .sort((a, b) => a.priority - b.priority);
  }

  async createEmergencyContact(insertContact: InsertEmergencyContact): Promise<EmergencyContact> {
    const id = randomUUID();
    const contact: EmergencyContact = { ...insertContact, id };
    this.emergencyContacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
