// Mushroom Data Constants

export const mushrooms = [
  {
    id: "button-mushroom",
    name: "Button Mushroom",
    scientificName: "Agaricus bisporus",
    hindiName: "बटन मशरूम",
    icon: "🍄",
    color: "bg-pink-400",
    category: "commercial",
    temperature: "14-18°C",
    humidity: "80-85%",
    growingTime: "6-8 weeks",
    difficulty: "Easy",
    protein: "3.1g/100g",
    investment: "₹50,000 - ₹1,00,000",
    profit: "₹30,000/month",
    image: "https://images.unsplash.com/photo-1565209790-cc0e7bbec71c?w=800",
    benefits: [
      "High in protein and Vitamin D",
      "Boosts immune system",
      "Low in calories",
      "Rich in antioxidants"
    ],
    growsIn: ["Cool regions", "Temperature controlled rooms"],
    season: "Winter (October - March)",
    description: "सबसे ज्यादा उगाई जाने वाली मशरूम। व्यावसायिक खेती के लिए सबसे उपयुक्त।",
    cultivation: "Substrate: Wheat straw compost. Requires pasteurization and controlled temperature.",
    marketPrice: "₹200-300/kg",
  },
  {
    id: "oyster-mushroom",
    name: "Oyster Mushroom",
    scientificName: "Pleurotus ostreatus",
    hindiName: "ढींगरी मशरूम",
    icon: "🦪",
    color: "bg-teal-500",
    category: "commercial",
    temperature: "20-30°C",
    humidity: "80-90%",
    growingTime: "3-4 weeks",
    difficulty: "Very Easy",
    protein: "3.3g/100g",
    investment: "₹30,000 - ₹70,000",
    profit: "₹25,000/month",
    image: "https://images.unsplash.com/photo-1566408492138-45ed8e4f329c?w=800",
    benefits: [
      "तेजी से बढ़ती है",
      "Heart health में सहायक",
      "Anti-inflammatory properties",
      "Rich in B vitamins"
    ],
    growsIn: ["Tropical and subtropical regions", "All seasons"],
    season: "All year round",
    description: "सबसे तेज़ी से बढ़ने वाली मशरूम। कम निवेश, अधिक मुनाफा।",
    cultivation: "Substrate: Paddy straw, wheat straw. No composting required. Very easy to grow.",
    marketPrice: "₹150-250/kg",
  },
  {
    id: "shiitake",
    name: "Shiitake",
    scientificName: "Lentinula edodes",
    hindiName: "शिटाके मशरूम",
    icon: "🍄",
    color: "bg-amber-600",
    category: "commercial",
    temperature: "12-20°C",
    humidity: "75-85%",
    growingTime: "8-12 weeks",
    difficulty: "Medium",
    protein: "2.2g/100g",
    investment: "₹80,000 - ₹1,50,000",
    profit: "₹50,000/month",
    image: "https://images.unsplash.com/photo-1613563503852-50f8c5c840ae?w=800",
    benefits: [
      "Immune system booster",
      "Cancer prevention properties",
      "Heart health support",
      "Rich in copper and vitamin D"
    ],
    growsIn: ["Cool regions", "Hardwood logs or sawdust"],
    season: "Spring and Fall",
    description: "औषधीय गुणों से भरपूर। उच्च बाजार मूल्य।",
    cultivation: "Substrate: Hardwood sawdust. Requires inoculation and proper log management.",
    marketPrice: "₹400-600/kg",
  },
  {
    id: "milky-mushroom",
    name: "Milky Mushroom",
    scientificName: "Calocybe indica",
    hindiName: "दूधिया मशरूम",
    icon: "🥛",
    color: "bg-blue-300",
    category: "commercial",
    temperature: "25-35°C",
    humidity: "80-85%",
    growingTime: "4-5 weeks",
    difficulty: "Easy",
    protein: "3.5g/100g",
    investment: "₹40,000 - ₹80,000",
    profit: "₹30,000/month",
    image: "https://images.unsplash.com/photo-1599926893654-7f0e0c7e57f8?w=800",
    benefits: [
      "High protein content",
      "Suitable for hot climate",
      "White, attractive appearance",
      "Good shelf life"
    ],
    growsIn: ["Hot and humid regions", "Tropical climate"],
    season: "Summer (April - September)",
    description: "गर्म जलवायु के लिए उपयुक्त। भारतीय मौसम में अच्छी उपज।",
    cultivation: "Substrate: Paddy straw. Ideal for Indian tropical climate.",
    marketPrice: "₹200-300/kg",
  },
  {
    id: "paddy-straw",
    name: "Paddy Straw Mushroom",
    scientificName: "Volvariella volvacea",
    hindiName: "पैरा मशरूम",
    icon: "🌾",
    color: "bg-yellow-500",
    category: "commercial",
    temperature: "30-35°C",
    humidity: "85-90%",
    growingTime: "2 weeks",
    difficulty: "Medium",
    protein: "3.0g/100g",
    investment: "₹25,000 - ₹50,000",
    profit: "₹20,000/month",
    image: "https://images.unsplash.com/photo-1603898037225-5c5c4dd48b9c?w=800",
    benefits: [
      "सबसे तेज़ बढ़ने वाली (2 weeks)",
      "High temperature tolerant",
      "Good source of vitamin C",
      "Low cultivation cost"
    ],
    growsIn: ["Very hot and humid regions"],
    season: "Peak summer",
    description: "सबसे तेज़ बढ़ने वाली व्यावसायिक मशरूम। 2 हफ्ते में तैयार।",
    cultivation: "Substrate: Paddy straw. Requires high temperature and humidity.",
    marketPrice: "₹100-200/kg",
  },
  {
    id: "reishi",
    name: "Reishi",
    scientificName: "Ganoderma lucidum",
    hindiName: "रेशी मशरूम",
    icon: "🔴",
    color: "bg-red-600",
    category: "medicinal",
    temperature: "25-30°C",
    humidity: "85-95%",
    growingTime: "12-16 weeks",
    difficulty: "Hard",
    protein: "2.5g/100g",
    investment: "₹1,00,000 - ₹2,00,000",
    profit: "₹80,000/month",
    image: "https://images.unsplash.com/photo-1619170669897-5f1e5bb6f823?w=800",
    benefits: [
      "'Mushroom of immortality'",
      "Immune system enhancement",
      "Anti-cancer properties",
      "Stress reduction"
    ],
    growsIn: ["Hardwood logs", "Controlled environment"],
    season: "Year-round (controlled)",
    description: "'अमरता की मशरूम'। उच्च औषधीय मूल्य। बहुत महंगी बिकती है।",
    cultivation: "Substrate: Hardwood sawdust. Requires advanced techniques.",
    marketPrice: "₹2000-4000/kg",
  },
  {
    id: "lions-mane",
    name: "Lion's Mane",
    scientificName: "Hericium erinaceus",
    hindiName: "शेर की अयाल मशरूम",
    icon: "🦁",
    color: "bg-orange-300",
    category: "medicinal",
    temperature: "15-20°C",
    humidity: "85-95%",
    growingTime: "10-14 weeks",
    difficulty: "Hard",
    protein: "2.8g/100g",
    investment: "₹1,20,000 - ₹2,50,000",
    profit: "₹1,00,000/month",
    image: "https://images.unsplash.com/photo-1618044619888-009e412ff12a?w=800",
    benefits: [
      "Brain health support",
      "Nerve regeneration",
      "Improves memory",
      "Reduces anxiety and depression"
    ],
    growsIn: ["Hardwood substrates", "Cool climate"],
    season: "Fall and Winter",
    description: "दिमाग के लिए सबसे अच्छी मशरूम। Nerve cells को बढ़ाती है।",
    cultivation: "Substrate: Hardwood sawdust with supplementation.",
    marketPrice: "₹3000-5000/kg",
  },
  {
    id: "turkey-tail",
    name: "Turkey Tail",
    scientificName: "Trametes versicolor",
    hindiName: "टर्की टेल मशरूम",
    icon: "🦃",
    color: "bg-purple-500",
    category: "medicinal",
    temperature: "20-25°C",
    humidity: "80-90%",
    growingTime: "8-12 weeks",
    difficulty: "Medium",
    protein: "2.0g/100g",
    investment: "₹70,000 - ₹1,50,000",
    profit: "₹60,000/month",
    image: "https://images.unsplash.com/photo-1614103308236-e863e54cd3f3?w=800",
    benefits: [
      "Cancer treatment support",
      "Powerful antioxidant",
      "Gut health improvement",
      "Immune system booster"
    ],
    growsIn: ["Hardwood logs and stumps"],
    season: "Year-round",
    description: "कैंसर के इलाज में सहायक। बहुत शक्तिशाली antioxidant।",
    cultivation: "Substrate: Hardwood chips or logs.",
    marketPrice: "₹1500-3000/kg",
  },
  {
    id: "cordyceps",
    name: "Cordyceps",
    scientificName: "Cordyceps sinensis",
    hindiName: "कॉर्डिसेप्स",
    icon: "⚡",
    color: "bg-yellow-600",
    category: "medicinal",
    temperature: "18-22°C",
    humidity: "70-80%",
    growingTime: "16-20 weeks",
    difficulty: "Very Hard",
    protein: "3.5g/100g",
    investment: "₹2,00,000 - ₹5,00,000",
    profit: "₹2,00,000/month",
    image: "https://images.unsplash.com/photo-1584949091087-966ba1044654?w=800",
    benefits: [
      "Energy booster",
      "Athletic performance enhancement",
      "Anti-aging properties",
      "Kidney and liver health"
    ],
    growsIn: ["Specialized artificial media"],
    season: "Controlled environment only",
    description: "सबसे महंगी मशरूम। Energy और stamina बढ़ाती है।",
    cultivation: "Very complex cultivation. Requires specialized knowledge and equipment.",
    marketPrice: "₹10,000-20,000/kg",
  },
  {
    id: "enoki",
    name: "Enoki",
    scientificName: "Flammulina velutipes",
    hindiName: "एनोकी मशरूम",
    icon: "🍜",
    color: "bg-slate-200",
    category: "commercial",
    temperature: "10-15°C",
    humidity: "85-90%",
    growingTime: "6-8 weeks",
    difficulty: "Medium",
    protein: "2.7g/100g",
    investment: "₹60,000 - ₹1,20,000",
    profit: "₹40,000/month",
    image: "https://images.unsplash.com/photo-1552953300-93df5c65e31d?w=800",
    benefits: [
      "Cancer-fighting properties",
      "Low calorie",
      "Rich in fiber",
      "Supports immunity"
    ],
    growsIn: ["Cool regions", "Bottles or bags"],
    season: "Winter",
    description: "पतली, लंबी सफेद मशरूम। Japanese cuisine में popular।",
    cultivation: "Substrate: Hardwood sawdust. Requires bottle cultivation.",
    marketPrice: "₹300-500/kg",
  },
];

// Farming Steps
export const farmingSteps = [
  {
    step: 1,
    title: "Substrate Preparation",
    titleHindi: "सब्सट्रेट तैयार करना",
    duration: "1 week",
    description: "Prepare and sterilize the growing medium (straw, sawdust, etc.)",
    details: [
      "Select appropriate substrate material",
      "Soak in water for 12-24 hours",
      "Pasteurize at 60-70°C",
      "Cool down and drain excess water"
    ]
  },
  {
    step: 2,
    title: "Spawn Preparation",
    titleHindi: "स्पॉन तैयार करना",
    duration: "2-3 weeks",
    description: "Prepare or purchase mushroom spawn (mycelium)",
    details: [
      "Purchase quality spawn from certified suppliers",
      "OR prepare your own spawn",
      "Store at 2-4°C until use",
      "Check for contamination"
    ]
  },
  {
    step: 3,
    title: "Spawning/Inoculation",
    titleHindi: "बीजारोपण",
    duration: "1 day",
    description: "Mix spawn with prepared substrate",
    details: [
      "Maintain sterile conditions",
      "Mix spawn thoroughly with substrate",
      "Fill in bags or trays",
      "Seal properly"
    ]
  },
  {
    step: 4,
    title: "Incubation",
    titleHindi: "इन्क्यूबेशन",
    duration: "15-25 days",
    description: "Allow mycelium to colonize the substrate",
    details: [
      "Maintain dark conditions",
      "Control temperature (species specific)",
      "Keep humidity at 80-90%",
      "Monitor for contamination"
    ]
  },
  {
    step: 5,
    title: "Fruiting/Cropping",
    titleHindi: "फलन",
    duration: "7-15 days",
    description: "Provide conditions for mushroom fruiting",
    details: [
      "Introduce fresh air",
      "Provide indirect light",
      "Maintain high humidity",
      "Lower temperature slightly"
    ]
  },
  {
    step: 6,
    title: "Harvesting",
    titleHindi: "कटाई",
    duration: "Ongoing",
    description: "Harvest mushrooms at the right stage",
    details: [
      "Harvest before spore release",
      "Twist and pull gently",
      "Clean and package immediately",
      "Multiple flushes possible"
    ]
  },
];

// Equipment Required
export const equipment = [
  { name: "Growing Room/Shed", cost: "₹20,000 - ₹50,000", icon: "🏠" },
  { name: "Humidity Controller", cost: "₹5,000 - ₹15,000", icon: "💧" },
  { name: "Temperature Controller", cost: "₹3,000 - ₹10,000", icon: "🌡️" },
  { name: "Polythene Bags", cost: "₹500 - ₹2,000", icon: "👜" },
  { name: "Spawn", cost: "₹50 - ₹100/kg", icon: "🌱" },
  { name: "Substrate Material", cost: "₹10 - ₹30/kg", icon: "🌾" },
  { name: "Sprayer", cost: "₹500 - ₹3,000", icon: "💦" },
  { name: "Sterilization Equipment", cost: "₹10,000 - ₹30,000", icon: "🔥" },
];

// Benefits of Mushroom Farming
export const benefits = [
  {
    title: "कम जगह में खेती",
    description: "Small space required, can be done even in urban areas",
    icon: "📏"
  },
  {
    title: "कम समय में फसल",
    description: "Quick harvest cycle (2-8 weeks)",
    icon: "⏱️"
  },
  {
    title: "साल भर कमाई",
    description: "Year-round production possible",
    icon: "💰"
  },
  {
    title: "कम पानी की जरूरत",
    description: "Water efficient farming",
    icon: "💧"
  },
  {
    title: "उच्च पोषण मूल्य",
    description: "High protein and medicinal value",
    icon: "🏋️"
  },
  {
    title: "अच्छा मार्केट",
    description: "Growing demand in market",
    icon: "📈"
  },
];

// Training Programs
export const trainingPrograms = [
  {
    name: "Basic Mushroom Cultivation",
    duration: "3 days",
    fee: "₹3,000",
    topics: ["Substrate preparation", "Spawn handling", "Basic cultivation"]
  },
  {
    name: "Advanced Commercial Farming",
    duration: "7 days",
    fee: "₹10,000",
    topics: ["Business planning", "Large scale production", "Marketing"]
  },
  {
    name: "Medicinal Mushroom Cultivation",
    duration: "5 days",
    fee: "₹15,000",
    topics: ["Reishi cultivation", "Lion's Mane farming", "Value addition"]
  },
];

// FAQs
export const faqs = [
  {
    question: "मशरूम की खेती कहां कर सकते हैं?",
    answer: "मशरूम की खेती घर, बालकनी, छत, या किसी भी छायादार जगह पर की जा सकती है। एक कमरे में भी शुरुआत कर सकते हैं।"
  },
  {
    question: "कितनी investment चाहिए?",
    answer: "छोटे स्तर पर ₹25,000 से ₹50,000 में शुरू कर सकते हैं। बड़े पैमाने पर ₹2-5 लाख तक लग सकते हैं।"
  },
  {
    question: "कितना profit हो सकता है?",
    answer: "Button mushroom में ₹20,000-40,000/month और medicinal mushrooms में ₹50,000-2,00,000/month तक कमाई संभव है।"
  },
  {
    question: "Training कहां से लें?",
    answer: "ICAR, KVK, Agricultural universities, और private training centers से प्रशिक्षण ले सकते हैं।"
  },
  {
    question: "Market कैसे मिलेगा?",
    answer: "Local markets, restaurants, hotels, online platforms, और direct consumers को बेच सकते हैं।"
  },
];

// Success Stories
export const successStories = [
  {
    name: "राजेश कुमार",
    location: "पंजाब",
    investment: "₹50,000",
    monthlyIncome: "₹40,000",
    story: "छोटे से कमरे में शुरू की और अब 5 rooms में commercial farming कर रहे हैं।",
    mushroom: "Button Mushroom"
  },
  {
    name: "प्रिया शर्मा",
    location: "महाराष्ट्र",
    investment: "₹1,00,000",
    monthlyIncome: "₹80,000",
    story: "Medicinal mushrooms से शुरुआत की और अब export भी करती हैं।",
    mushroom: "Reishi & Lion's Mane"
  },
  {
    name: "अमित पाटिल",
    location: "गुजरात",
    investment: "₹30,000",
    monthlyIncome: "₹25,000",
    story: "Oyster mushroom से शुरुआत की। बहुत कम निवेश में अच्छी कमाई।",
    mushroom: "Oyster Mushroom"
  },
];

// Locations/Regions
export const regions = [
  { name: "North India", suitable: ["Button", "Oyster", "Shiitake"], icon: "🏔️" },
  { name: "South India", suitable: ["Oyster", "Milky", "Paddy Straw"], icon: "🌴" },
  { name: "East India", suitable: ["Oyster", "Paddy Straw"], icon: "🌾" },
  { name: "West India", suitable: ["Button", "Oyster", "Milky"], icon: "🏜️" },
];
