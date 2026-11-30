"use strict";

const zineGrammar = {
  // action split workaround delimiters
  c: ["§"], // commas
  d: ["¶"], // periods

  // ================================================================
  // p1 title & warning
  // ================================================================
  // title
  p1_Sizes: [
    "abridged",
    "abbreviated",
    "comprehensive",
    "concise",
    "condensed",
    "exhaustive",
    "expurgated",
    "miniature",
    "multivolume",
    "portable",
    "streamlined",
    "summarised",
    "unabridged",
  ],
  p1_Assessments: [
    "amended",
    "archived",
    "complete",
    "definitive",
    "deprecated",
    "detailed",
    "illustrative",
    "incomplete",
    "interim",
    "provisional",
    "questionable",
    "tentative",
    "unauthorised",
    "unofficial",
  ],
  p1_Issues: [
    "controlled",
    "classified",
    "declassified",
    "emergency-issue",
    "internal",
    "limited-issue",
    "official",
    "proprietary",
    "reprinted",
    "restricted",
    "sanctioned",
    "special-issue",
    "standard-issue",
    "surplus",
    "top-secret",
  ],
  //manifest statute rubric framework dossier
  p1_Nouns: [
    "archival register",
    "compliance ledger",
    "diagnostic standard",
    "field directory",
    "field guide",
    "grammatical charter",
    "instruction booklet",
    "introductory packet",
    "linguistic mandate",
    "operating directive",
    "policy handbook",
    "procedural docket",
    "reference manual",
    "safety protocol",
    "service reference",
    "specimen catalogue",
    "statutory ordinance",
    "technical index",
    "training manual",
  ],
  p1_TitleOrder: ["#p1_Size# #p1_Assessment# #p1_Issue#"],
  p1_Title: [
    "#[p1_Size:#p1_Sizes#]" +
      "[p1_Assessment:#p1_Assessments#]" +
      "[p1_Issue:#p1_Issues#]" +
      "p1_TitleOrder# #p1_Nouns#",
  ],
  // warning
  p1_Warning: [
    "Some descriptions have been deliberately #p1_Mishandled#.",
    "Please read all adjectives in the order #p1_Provided#.",
    "Incorrect word order may be #p1_Detected# without specialist equipment.",
    "Please #p1_Report# any adjectives found outside their assigned categories.",
    "Unauthorised adjective movement may result in grammatical #p1_Irregularities#.",
    "Do not attempt to rearrange adjectives without #p1_Appropriate# supervision.",
    "Familiarity with English does not constitute #p1_Formal# authorisation.",
    "All descriptions are subject to further grammatical #p1_Inspection#.",
  ],
  p1_Mishandled: ["mishandled", "misfiled", "rearranged"],
  p1_Provided: ["provided", "printed", "specified"],
  p1_Detected: ["detected", "identified", "recognised"],
  p1_Report: ["report", "quarantine", "document"],
  p1_Irregularities: ["irregularities", "disturbances", "consequences"],
  p1_Appropriate: ["appropriate", "qualified", "adult"],
  p1_Formal: ["formal", "official", "sufficient"],
  p1_Inspection: ["inspection", "examination", "investigation"],

  // ================================================================
  // p2 & p3 specimens
  // ================================================================

  // noun & adjective lists
  specimenNouns: [
    "aquarium",
    "banjo",
    "basket",
    "bicycle",
    "binder",
    "book",
    "bookshelf",
    "bowl",
    "bucket",
    "cabinet",
    "camera",
    "candle",
    "car",
    "chair",
    "clipboard",
    "clock",
    "coat",
    "colander",
    "cushion",
    "desk",
    "easel",
    "flowerpot",
    "globe",
    "gramophone",
    "guitar",
    "hammer",
    "helmet",
    "kettle",
    "kite",
    "ladder",
    "lamp",
    "lantern",
    "lunchbox",
    "mirror",
    "mug",
    "pencil",
    "pillow",
    "radio",
    "rug",
    "ruler",
    "slipper",
    "sofa",
    "spaceship",
    "spade",
    "stapler",
    "suitcase",
    "table",
    "teapot",
    "telescope",
    "toolbox",
    "trinket",
    "trolley",
    "trophy",
    "typewriter",
    "umbrella",
    "unicycle",
    "vase",
    "wheelbarrow",
  ],
  sizes: [
    "big",
    "bulky",
    "colossal",
    "compact",
    "dinky",
    "enormous",
    "giant",
    "huge",
    "large",
    "little",
    "massive",
    "miniature",
    "small",
    "tiny",
  ],
  colours: [
    "blue",
    "green",
    "yellow",
    "red",
    "black",
    "white",
    "grey",
    "orange",
    "pink",
    "purple",
    "silver",
    "gold",
    "brown",
    "beige",
    "turquoise",
  ],
  ages: [
    "ancient",
    "antique",
    "brand-new",
    "century-old",
    "Edwardian",
    "medieval",
    "modern",
    "new",
    "old",
    "pre-war",
    "prehistoric",
    "Victorian",
    "vintage",
  ],
  materials: [
    "bronze",
    "cardboard",
    "ceramic",
    "copper",
    "glass",
    "leather",
    "marble",
    "metal",
    "paper",
    "plastic",
    "rubber",
    "steel",
    "stone",
    "velvet",
    "wax",
    "wooden",
  ],
  // noun + adjective groupings
  sizeColourSet: [
    "[first:#sizes#][firstCategory:size]" +
      "[second:#colours#][secondCategory:colour]" +
      "[noun:#specimenNouns#][pair:size + colour]",
  ],
  ageMaterialSet: [
    "[first:#ages#][firstCategory:age]" +
      "[secondCategory:material]" +
      "[#materialNounChoice#][pair:age + material]",
  ],
  sizeAgeSet: [
    "[first:#sizes#][firstCategory:size]" +
      "[second:#ages#][secondCategory:age]" +
      "[noun:#specimenNouns#][pair:size + age]",
  ],
  // material customisation
  materialNounChoice: [
    "[noun:#specimenNouns#][second:#materials#]",
    "[noun:#specimenNouns#][second:#materials#]",
    "[#matchedMaterialNoun#]",
  ],
  matchedMaterialNoun: [
    "[noun:#clothingNouns#][second:#clothingMaterials#]",
    "[noun:#furnitureNouns#][second:#furnitureMaterials#]",
    "[noun:#vesselNouns#][second:#vesselMaterials#]",
    "[noun:#equipmentNouns#][second:#equipmentMaterials#]",
    "[noun:#stationeryNouns#][second:#stationeryMaterials#]",
  ],
  //
  clothingNouns: ["coat", "cushion", "pillow", "rug", "slipper", "umbrella"],
  clothingMaterials: [
    "canvas",
    "cotton",
    "leather",
    "linen",
    "nylon",
    "plastic",
    "rubber",
    "silk",
    "velvet",
    "woollen",
  ],
  furnitureNouns: ["bookshelf", "cabinet", "chair", "desk", "easel", "sofa", "table"],
  furnitureMaterials: [
    "bamboo",
    "leather",
    "marble",
    "metal",
    "oak",
    "plastic",
    "velvet",
    "wicker",
    "wooden",
  ],
  vesselNouns: [
    "basket",
    "bowl",
    "bucket",
    "colander",
    "flowerpot",
    "kettle",
    "mug",
    "teapot",
    "vase",
  ],
  vesselMaterials: [
    "ceramic",
    "copper",
    "enamel",
    "glass",
    "metal",
    "plastic",
    "steel",
    "stone",
    "wicker",
    "wooden",
  ],
  equipmentNouns: [
    "camera",
    "clock",
    "globe",
    "gramophone",
    "hammer",
    "helmet",
    "lamp",
    "lantern",
    "radio",
    "telescope",
    "toolbox",
    "trophy",
    "typewriter",
  ],
  equipmentMaterials: [
    "aluminium",
    "brass",
    "bronze",
    "copper",
    "glass",
    "metal",
    "plastic",
    "rubber",
    "steel",
    "wooden",
  ],
  stationeryNouns: ["binder", "book", "clipboard", "pencil", "ruler", "stapler"],
  stationeryMaterials: [
    "cardboard",
    "leather",
    "metal",
    "paper",
    "plastic",
    "rubber",
    "vellum",
    "wooden",
  ],
  // split into 3 specimen selections
  captureOne: [
    "[onePair:#pair#]" +
      "[oneNoun:#noun#]" +
      "[oneFirst:#first#][oneSecond:#second#]" +
      "[oneFirstCategory:#firstCategory#]" +
      "[oneSecondCategory:#secondCategory#]" +
      "[oneCorrect:#correct#][oneIncorrect:#incorrect#]",
  ],
  captureTwo: [
    "[twoPair:#pair#]" +
      "[twoNoun:#noun#]" +
      "[twoFirst:#first#][twoSecond:#second#]" +
      "[twoFirstCategory:#firstCategory#]" +
      "[twoSecondCategory:#secondCategory#]" +
      "[twoCorrect:#correct#][twoIncorrect:#incorrect#]",
  ],
  captureThree: [
    "[threePair:#pair#]" +
      "[threeNoun:#noun#]" +
      "[threeFirst:#first#][threeSecond:#second#]" +
      "[threeFirstCategory:#firstCategory#]" +
      "[threeSecondCategory:#secondCategory#]" +
      "[threeCorrect:#correct#][threeIncorrect:#incorrect#]",
  ],
  // re-order for randomness
  scheduleSet: [
    "[#sizeColourSet#][#captureOne#][#ageMaterialSet#][#captureTwo#][#sizeAgeSet#][#captureThree#]",
    "[#sizeColourSet#][#captureOne#][#sizeAgeSet#][#captureTwo#][#ageMaterialSet#][#captureThree#]",
    "[#ageMaterialSet#][#captureOne#][#sizeColourSet#][#captureTwo#][#sizeAgeSet#][#captureThree#]",
    "[#ageMaterialSet#][#captureOne#][#sizeAgeSet#][#captureTwo#][#sizeColourSet#][#captureThree#]",
    "[#sizeAgeSet#][#captureOne#][#sizeColourSet#][#captureTwo#][#ageMaterialSet#][#captureThree#]",
    "[#sizeAgeSet#][#captureOne#][#ageMaterialSet#][#captureTwo#][#sizeColourSet#][#captureThree#]",
  ],
  // complete the phrases
  correct: ["#first.a# #second# #noun#"],
  incorrect: ["#second.a# #first# #noun#"],
  // group options and answer
  orderOneSet: [
    "[oneOptionA:#oneCorrect#][oneOptionB:#oneIncorrect#][oneAnswer:A]",
    "[oneOptionA:#oneIncorrect#][oneOptionB:#oneCorrect#][oneAnswer:B]",
  ],
  orderTwoSet: [
    "[twoOptionA:#twoCorrect#][twoOptionB:#twoIncorrect#][twoAnswer:A]",
    "[twoOptionA:#twoIncorrect#][twoOptionB:#twoCorrect#][twoAnswer:B]",
  ],
  orderThreeSet: [
    "[threeOptionA:#threeCorrect#][threeOptionB:#threeIncorrect#][threeAnswer:A]",
    "[threeOptionA:#threeIncorrect#][threeOptionB:#threeCorrect#][threeAnswer:B]",
  ],

  // ================================================================
  // p2 intro & instruction
  // ================================================================
  //intro
  p2_Introduction: ["#p2_Examination# #p2_Warning#", "#p2_Examination# #p2_Encouragement#"],
  p2_Examination: [
    "Examine these specimens.",
    "Consider the following descriptions.",
    "Read both phrases aloud.",
    "Inspect the following descriptions.",
    "Compare the two versions presented here.",
    "Study the descriptions before proceeding.",
    "Observe the following linguistic specimens.",
    "Review the evidence presented below.",
    "Examine both versions of the description.",
  ],
  p2_Warning: [
    "Do not consult a grammar book.",
    "Outside assistance is discouraged.",
    "Please refrain from checking the rules.",
    "Reference materials are not permitted.",
    "Prior knowledge should be disregarded where possible.",
    "Consulting a dictionary will not necessarily help.",
    "The use of supplementary documentation is discouraged.",
  ],
  p2_Encouragement: [
    "Trust your first instinct.",
    "Your initial discomfort may be informative.",
    "No specialist training is required.",
    "Your immediate reaction is sufficient.",
    "A moment of hesitation may be revealing.",
    "There is no need to explain your answer just yet.",
  ],
  // instruction
  p2_Instruction: ["#p2_InstructionsSingle#", "#p2_InstructionNested#", "#p2_InstructionNested#"],
  p2_InstructionsSingle: [
    "Please select the less suspicious description.",
    "Choose whichever description sounds more natural.",
    "Identify the wording least likely to alarm a grammarian.",
    "Identify the phrase that has suffered the least grammatical damage.",
    "Which version would you trust to appear in print?",
    "Choose the option that sounds least like a clerical error.",
  ],
  p2_InstructionNested: [
    "#p2_SelectVerb# the #p2_ChoiceNoun# that #p2_ChoiceCriterion#.",
    "Which #p2_ChoiceNoun# #p2_ChoiceCriterion#?",
  ],
  p2_SelectVerb: ["Choose", "Select", "Identify", "Find"],
  p2_ChoiceNoun: ["description", "version", "phrase", "wording", "option"],
  p2_ChoiceCriterion: [
    "#p2_PerceptionVerb# #p2_Naturalness#",
    "#p2_WordOrderVerb# the #p2_OrderDescription# adjective order",
  ],
  p2_PerceptionVerb: ["sounds", "feels", "seems"],
  p2_Naturalness: [
    "more natural",
    "better to you",
    "more like something you would say",
    "more familiar to you",
    "right to you",
  ],
  p2_WordOrderVerb: ["has", "uses", "follows"],
  p2_OrderDescription: ["more natural", "usual", "expected", "more familiar"],

  // ================================================================
  // p3 intro & close
  // ================================================================
  //intro
  p3_Introduction: ["#p3_Report#", "#p3_Submission#", "#p3_Investigation#"],

  p3_Report: ["#p3_Quantity# #p3_Issue# have been #p3_Reported#."],
  p3_Quantity: ["Further", "Additional", "Several", "More"],
  p3_Issue: ["irregularities", "anomalies", "discrepancies"],
  p3_Reported: ["reported", "detected", "observed"],

  p3_Submission: ["#p3_SubmissionQuantity# specimens have been #p3_Received#."],
  p3_SubmissionQuantity: ["Additional", "Further", "Two more"],
  p3_Received: ["received", "submitted", "provided for examination"],

  p3_Investigation: ["The #p3_Process# #p3_Continues#."],
  p3_Process: ["investigation", "examination", "inquiry"],
  p3_Continues: ["continues", "remains ongoing", "is not yet complete"],

  // closing
  p3_Closing: [
    "#p3_Question#",
    "#p3_Reassurance# But can you tell why?",
    "#p3_Observation#",
    "#p3_Transition#",
  ],

  p3_Question: [
    "Do you know why?",
    "Can you explain the difference?",
    "What makes one version sound more natural?",
    "Can you identify the pattern?",
    "What makes the difference?",
    "Why does one version sound better?",
    "Can you explain your choice?",
    "What determines the order?",
  ],

  p3_Reassurance: [
    "No formal training should be necessary.",
    "No specialist knowledge is required.",
    "A detailed explanation is not yet necessary.",
    "No qualifications are required.",
    "Your instincts are probably sufficient.",
    "You may already know the answer.",
  ],

  p3_Observation: ["Most #p3_Speakers# can #p3_Detect# the #p3_Disturbance#. Can you?"],
  p3_Speakers: ["speakers", "people", "readers", "English speakers", "native speakers"],
  p3_Detect: ["detect", "recognise", "sense", "notice", "identify", "spot"],
  p3_Disturbance: [
    "disturbance",
    "irregularity",
    "difference",
    "discrepancy",
    "awkwardness",
    "mismatch",
  ],

  p3_Transition: [
    "There is a #p3_PatternDescription# pattern.",
    "The difference is #p3_ExplanationStatus#.",
    "The explanation #p3_ExplanationVerb#.",
    "These choices are not entirely arbitrary.",
    "Your instincts may be following a rule.",
  ],
  p3_PatternDescription: ["recognisable", "underlying", "consistent", "familiar"],
  p3_ExplanationStatus: [
    "not entirely accidental",
    "more systematic than it appears",
    "less mysterious than it seems",
  ],
  p3_ExplanationVerb: ["follows", "comes next", "is forthcoming"],

  // ================================================================
  // p4 speciment answers from above
  // ================================================================

  // ================================================================
  // p5 EVERYBODY SHUFFLIN'
  // ================================================================
  // layout
  p5_Layout: ["grid", "vertical", "diagonal"],

  // word lists (can be over-written)
  p5_Opinion_List: [
    "awful",
    "awesome",
    "beautiful",
    "boring",
    "dreadful",
    "hideous",
    "lovely",
    "magnificent",
    "preposterous",
    "ugly",
  ],
  p5_Size_List: [
    "big",
    "colossal",
    "enormous",
    "gargantuan",
    "huge",
    "large",
    "little",
    "microscopic",
    "miniature",
    "small",
    "tiny",
  ],
  p5_Quality_List: [
    "brittle",
    "flexible",
    "hard",
    "indestructible",
    "rough",
    "shiny",
    "slippery",
    "smooth",
    "soft",
    "squishy",
    "sturdy",
  ],
  p5_Age_List: [
    "ancient",
    "antediluvian",
    "antique",
    "futuristic",
    "medieval",
    "modern",
    "new",
    "old",
    "prehistoric",
    "recent",
    "vintage",
  ],
  p5_Shape_List: [
    "cylindrical",
    "flat",
    "hexagonal",
    "oval",
    "rectangular",
    "round",
    "spiral",
    "spherical",
    "square",
    "triangular",
  ],
  p5_Colour_List: [
    "blue",
    "chartreuse",
    "green",
    "orange",
    "puce",
    "purple",
    "red",
    "turquoise",
    "ultramarine",
    "vermilion",
    "yellow",
  ],
  p5_Origin_List: [
    "Atlantean",
    "Byzantine",
    "Egyptian",
    "French",
    "Italian",
    "Japanese",
    "Martian",
    "Mesopotamian",
    "Scottish",
    "Welsh",
  ],
  p5_Material_List: [
    "cardboard",
    "ceramic",
    "glass",
    "leather",
    "plastic",
    "polyurethane",
    "rubber",
    "steel",
    "titanium",
    "velvet",
    "wooden",
  ],
  p5_Purpose_List: ["These do not get used."],
  p5_Noun_List: ["They are dynamically assigned by the paired sets below."],
  // New nouns & purpose-adjectives.
  p5_NounSet: [
    "#p5_FurnitureSet#",
    "#p5_ClothingSet#",
    "#p5_LightingSet#",
    "#p5_ContainerSet#",
    "#p5_KitchenSet#",
    "#p5_ProtectiveSet#",
    "#p5_CleaningSet#",
  ],
  p5_FurnitureSet: ["[p5_Noun:#p5_FurnitureNouns#][p5_PurposeCandidate:#p5_FurniturePurposes#]"],
  p5_ClothingSet: ["[p5_Noun:#p5_ClothingNouns#][p5_PurposeCandidate:#p5_ClothingPurposes#]"],
  p5_LightingSet: ["[p5_Noun:#p5_LightingNouns#][p5_PurposeCandidate:#p5_LightingPurposes#]"],
  p5_ContainerSet: ["[p5_Noun:#p5_ContainerNouns#][p5_PurposeCandidate:#p5_ContainerPurposes#]"],
  p5_KitchenSet: ["[p5_Noun:#p5_KitchenNouns#][p5_PurposeCandidate:#p5_KitchenPurposes#]"],
  p5_ProtectiveSet: ["[p5_Noun:#p5_ProtectiveNouns#][p5_PurposeCandidate:#p5_ProtectivePurposes#]"],
  p5_CleaningSet: ["[p5_Noun:#p5_CleaningNouns#][p5_PurposeCandidate:#p5_CleaningPurposes#]"],

  p5_FurnitureNouns: ["bench", "chair", "stool", "table"],
  p5_FurniturePurposes: ["camping", "dining", "garden", "picnic"],
  p5_ClothingNouns: ["jacket", "shoe", "sock"],
  p5_ClothingPurposes: ["climbing", "cycling", "hiking", "running", "walking"],
  p5_LightingNouns: ["lamp", "lantern", "light", "torch"],
  p5_LightingPurposes: ["camping", "emergency", "reading"],
  p5_ContainerNouns: ["bag", "basket", "box", "crate"],
  p5_ContainerPurposes: ["laundry", "recycling", "shopping", "storage"],
  p5_KitchenNouns: ["dish", "pan", "tray"],
  p5_KitchenPurposes: ["baking", "roasting", "serving"],
  p5_ProtectiveNouns: ["glove", "helmet", "mask"],
  p5_ProtectivePurposes: ["cycling", "skiing", "welding"],
  p5_CleaningNouns: ["brush", "cloth", "sponge"],
  p5_CleaningPurposes: ["cleaning", "scrubbing", "washing"],

  // combined whole phrase
  p5_Phrase:
    "#p5_Opinion##p5_Size##p5_Quality##p5_Age##p5_Shape##p5_Colour##p5_Origin##p5_Material##p5_Purpose##p5_Noun#",
  // 5 or 6
  chooseCount: ["[p5_Count:5]#s0_5#", "[p5_Count:6]#s0_6#"],

  // weighted paths
  // this is a bit of a hack to keep it all in Tracery
  // there are much cleaner ways of doing this in javascript
  // but where's the fun in that?
  s0_5: [
    "[p5_Opinion:#p5_Opinion_List# ]#s1_4#",
    "[p5_Opinion:#p5_Opinion_List# ]#s1_4#",
    "[p5_Opinion:#p5_Opinion_List# ]#s1_4#",
    "[p5_Opinion:#p5_Opinion_List# ]#s1_4#",
    "[p5_Opinion:#p5_Opinion_List# ]#s1_4#",
    "#s1_5#",
    "#s1_5#",
    "#s1_5#",
    "#s1_5#",
  ],
  s0_6: [
    "[p5_Opinion:#p5_Opinion_List# ]#s1_5#",
    "[p5_Opinion:#p5_Opinion_List# ]#s1_5#",
    "#s1_6#",
  ],
  s1_4: ["[p5_Size:#p5_Size_List# ]#s2_3#", "#s2_4#"],
  s1_5: [
    "[p5_Size:#p5_Size_List# ]#s2_4#",
    "[p5_Size:#p5_Size_List# ]#s2_4#",
    "[p5_Size:#p5_Size_List# ]#s2_4#",
    "[p5_Size:#p5_Size_List# ]#s2_4#",
    "[p5_Size:#p5_Size_List# ]#s2_4#",
    "#s2_5#",
    "#s2_5#",
    "#s2_5#",
  ],
  s1_6: [
    "[p5_Size:#p5_Size_List# ]#s2_5#",
    "[p5_Size:#p5_Size_List# ]#s2_5#",
    "[p5_Size:#p5_Size_List# ]#s2_5#",
    "#s2_6#",
  ],
  s2_3: [
    "[p5_Quality:#p5_Quality_List# ]#s3_2#",
    "[p5_Quality:#p5_Quality_List# ]#s3_2#",
    "[p5_Quality:#p5_Quality_List# ]#s3_2#",
    "#s3_3#",
    "#s3_3#",
    "#s3_3#",
    "#s3_3#",
  ],
  s2_4: [
    "[p5_Quality:#p5_Quality_List# ]#s3_3#",
    "[p5_Quality:#p5_Quality_List# ]#s3_3#",
    "[p5_Quality:#p5_Quality_List# ]#s3_3#",
    "[p5_Quality:#p5_Quality_List# ]#s3_3#",
    "#s3_4#",
    "#s3_4#",
    "#s3_4#",
  ],
  s2_5: [
    "[p5_Quality:#p5_Quality_List# ]#s3_4#",
    "[p5_Quality:#p5_Quality_List# ]#s3_4#",
    "[p5_Quality:#p5_Quality_List# ]#s3_4#",
    "[p5_Quality:#p5_Quality_List# ]#s3_4#",
    "[p5_Quality:#p5_Quality_List# ]#s3_4#",
    "#s3_5#",
    "#s3_5#",
  ],
  s2_6: [
    "[p5_Quality:#p5_Quality_List# ]#s3_5#",
    "[p5_Quality:#p5_Quality_List# ]#s3_5#",
    "[p5_Quality:#p5_Quality_List# ]#s3_5#",
    "[p5_Quality:#p5_Quality_List# ]#s3_5#",
    "[p5_Quality:#p5_Quality_List# ]#s3_5#",
    "[p5_Quality:#p5_Quality_List# ]#s3_5#",
    "[p5_Age:#p5_Age_List# ][p5_Shape:#p5_Shape_List# ][p5_Colour:#p5_Colour_List# ][p5_Origin:#p5_Origin_List# ][p5_Material:#p5_Material_List# ][p5_Purpose:#p5_PurposeCandidate# ]",
  ],
  s3_2: ["[p5_Age:#p5_Age_List# ]#s4_1#", "#s4_2#", "#s4_2#"],
  s3_3: ["[p5_Age:#p5_Age_List# ]#s4_2#", "#s4_3#"],
  s3_4: ["[p5_Age:#p5_Age_List# ]#s4_3#", "[p5_Age:#p5_Age_List# ]#s4_3#", "#s4_4#"],
  s3_5: [
    "[p5_Age:#p5_Age_List# ]#s4_4#",
    "[p5_Age:#p5_Age_List# ]#s4_4#",
    "[p5_Age:#p5_Age_List# ]#s4_4#",
    "[p5_Age:#p5_Age_List# ]#s4_4#",
    "[p5_Age:#p5_Age_List# ]#s4_4#",
    "[p5_Shape:#p5_Shape_List# ][p5_Colour:#p5_Colour_List# ][p5_Origin:#p5_Origin_List# ][p5_Material:#p5_Material_List# ][p5_Purpose:#p5_PurposeCandidate# ]",
  ],
  s4_1: ["[p5_Shape:#p5_Shape_List# ]", "#s5_1#", "#s5_1#", "#s5_1#", "#s5_1#"],
  s4_2: [
    "[p5_Shape:#p5_Shape_List# ]#s5_1#",
    "[p5_Shape:#p5_Shape_List# ]#s5_1#",
    "#s5_2#",
    "#s5_2#",
    "#s5_2#",
  ],
  s4_3: [
    "[p5_Shape:#p5_Shape_List# ]#s5_2#",
    "[p5_Shape:#p5_Shape_List# ]#s5_2#",
    "[p5_Shape:#p5_Shape_List# ]#s5_2#",
    "#s5_3#",
    "#s5_3#",
  ],
  s4_4: [
    "[p5_Shape:#p5_Shape_List# ]#s5_3#",
    "[p5_Shape:#p5_Shape_List# ]#s5_3#",
    "[p5_Shape:#p5_Shape_List# ]#s5_3#",
    "[p5_Shape:#p5_Shape_List# ]#s5_3#",
    "[p5_Colour:#p5_Colour_List# ][p5_Origin:#p5_Origin_List# ][p5_Material:#p5_Material_List# ][p5_Purpose:#p5_PurposeCandidate# ]",
  ],
  s5_1: ["[p5_Colour:#p5_Colour_List# ]", "#s6_1#", "#s6_1#", "#s6_1#"],
  s5_2: ["[p5_Colour:#p5_Colour_List# ]#s6_1#", "#s6_2#"],
  s5_3: [
    "[p5_Colour:#p5_Colour_List# ]#s6_2#",
    "[p5_Colour:#p5_Colour_List# ]#s6_2#",
    "[p5_Colour:#p5_Colour_List# ]#s6_2#",
    "[p5_Origin:#p5_Origin_List# ][p5_Material:#p5_Material_List# ][p5_Purpose:#p5_PurposeCandidate# ]",
  ],
  s6_1: ["[p5_Origin:#p5_Origin_List# ]", "#s7_1#", "#s7_1#"],
  s6_2: [
    "[p5_Origin:#p5_Origin_List# ]#s7_1#",
    "[p5_Origin:#p5_Origin_List# ]#s7_1#",
    "[p5_Material:#p5_Material_List# ][p5_Purpose:#p5_PurposeCandidate# ]",
  ],
  s7_1: ["[p5_Material:#p5_Material_List# ]", "[p5_Purpose:#p5_PurposeCandidate# ]"],

  // ================================================================
  // p6 intro and short word lists
  // ================================================================

  // intro phrase
  p6_Introduction: ["#p6_Orderly.a.capitalize# description, #p6_Method# #p6_Disordered#."],
  p6_Orderly: [
    "conventional",
    "correctly ordered",
    "normally ordered",
    "orderly",
    "properly arranged",
    "standard",
  ],
  p6_Method: [
    "deliberately",
    "gradually",
    "increasingly",
    "incrementally",
    "intentionally",
    "methodically",
    "progressively",
    "steadily",
    "systematically",
  ],
  p6_Disordered: ["altered", "disordered", "disrupted", "disturbed", "misordered", "rearranged"],

  // word lists
  p6_Set: ["#p6_SetOne#", "#p6_SetTwo#", "#p6_SetThree#"],
  p6_SetOne: ["[p6_A:#p6_Opinions#][p6_B:#p6_Sizes#][p6_C:#p6_Colours#][p6_D:#p6_Materials#]"],
  p6_SetTwo: ["[p6_A:#p6_Opinions#][p6_B:#p6_Ages#][p6_C:#p6_Shapes#][p6_D:#p6_Colours#]"],
  p6_SetThree: ["[p6_A:#p6_Sizes#][p6_B:#p6_Ages#][p6_C:#p6_Colours#][p6_D:#p6_Materials#]"],

  p6_Opinions: ["fine", "lovely", "nice", "odd", "plain", "ugly"],
  p6_Sizes: ["big", "huge", "large", "little", "small", "tiny"],
  p6_Ages: ["new", "modern", "old", "recent", "vintage"],
  p6_Shapes: ["curved", "flat", "oval", "round", "square"],
  p6_Colours: ["black", "blue", "brown", "green", "grey", "pink", "red", "white"],
  p6_Materials: ["brass", "glass", "metal", "steel", "stone", "wooden"],
  p6_Noun: [
    "bowl",
    "box",
    "chair",
    "desk",
    "lamp",
    "plate",
    "seat",
    "sign",
    "tile",
    "tray",
    "vase",
  ],

  p6_OneSet: [
    "[p6_OneOperation:swap-1-2][p6_OneA:#p6_B#][p6_OneB:#p6_A#][p6_OneC:#p6_C#][p6_OneD:#p6_D#]",
    "[p6_OneOperation:swap-2-3][p6_OneA:#p6_A#][p6_OneB:#p6_C#][p6_OneC:#p6_B#][p6_OneD:#p6_D#]",
    "[p6_OneOperation:swap-3-4][p6_OneA:#p6_A#][p6_OneB:#p6_B#][p6_OneC:#p6_D#][p6_OneD:#p6_C#]",
  ],
  p6_ThreeSet: [
    "[p6_ThreeOperation:swap-1-3][p6_ThreeA:#p6_C#][p6_ThreeB:#p6_B#][p6_ThreeC:#p6_A#][p6_ThreeD:#p6_D#]",
    "[p6_ThreeOperation:swap-2-4][p6_ThreeA:#p6_A#][p6_ThreeB:#p6_D#][p6_ThreeC:#p6_C#][p6_ThreeD:#p6_B#]",
    "[p6_ThreeOperation:move-1-to-4][p6_ThreeA:#p6_B#][p6_ThreeB:#p6_C#][p6_ThreeC:#p6_D#][p6_ThreeD:#p6_A#]",
    "[p6_ThreeOperation:move-4-to-1][p6_ThreeA:#p6_D#][p6_ThreeB:#p6_A#][p6_ThreeC:#p6_B#][p6_ThreeD:#p6_C#]",
  ],

  // ================================================================
  // p7 five different "complication" sections
  // ================================================================

  p7_Case: [
    "[#p7_CoordinationSet#]",
    "[#p7_CompoundsSet#]",
    "[#p7_EmphasisSet#]",
    "[#p7_AmbiguitySet#]",
    "[#p7_SubjectivitySet#]",
  ],

  // ================================================================
  // 1/5 COORDINATION
  // ================================================================

  p7_CoordinationSet: ["[p7_Type:coordination][p7_Label:Coordination][#p7_CoordinationExample#]"],

  p7_CoordinationExample: [
    "[#p7_CoordinationChair#]",
    "[#p7_CoordinationRoom#]",
    "[#p7_CoordinationCellar#]",
    "[#p7_CoordinationChild#]",
    "[#p7_CoordinationDay#]",
    "[#p7_CoordinationFabric#]",
    "[#p7_CoordinationGarden#]",
    "[#p7_CoordinationRoad#]",
    "[#p7_CoordinationVoice#]",
  ],
  p7_CoordinationChair: [
    "[p7_First:cosy][p7_Second:comfortable][p7_Noun:chair]" +
      "[p7_Explanation:#p7_CoordinationChairExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationRoom: [
    "[p7_First:gloomy][p7_Second:miserable][p7_Noun:room]" +
      "[p7_Explanation:#p7_CoordinationRoomExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationCellar: [
    "[p7_First:cold][p7_Second:damp][p7_Noun:cellar]" +
      "[p7_Explanation:#p7_CoordinationCellarExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationChild: [
    "[p7_First:tired][p7_Second:hungry][p7_Noun:child]" +
      "[p7_Explanation:#p7_CoordinationChildExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationDay: [
    "[p7_First:warm][p7_Second:sunny][p7_Noun:day]" +
      "[p7_Explanation:#p7_CoordinationDayExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationFabric: [
    "[p7_First:soft][p7_Second:smooth][p7_Noun:fabric]" +
      "[p7_Explanation:#p7_CoordinationFabricExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationGarden: [
    "[p7_First:quiet][p7_Second:peaceful][p7_Noun:garden]" +
      "[p7_Explanation:#p7_CoordinationGardenExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationRoad: [
    "[p7_First:narrow][p7_Second:winding][p7_Noun:road]" +
      "[p7_Explanation:#p7_CoordinationRoadExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationVoice: [
    "[p7_First:calm][p7_Second:gentle][p7_Noun:voice]" +
      "[p7_Explanation:#p7_CoordinationVoiceExplanation#]" +
      "[#p7_CoordinationConstruct#]",
  ],
  p7_CoordinationChairExplanation: [
    "With coordinate descriptions#c# a comma or “and” can connect adjectives#d# Their order may be more flexible#c# though the tone can change#d#",
  ],
  p7_CoordinationRoomExplanation: [
    "Rather than describing different aspects such as size or age#c# these adjectives express similar impressions#d# Either can come first#d#",
  ],
  p7_CoordinationCellarExplanation: [
    "Both adjectives describe the conditions in the cellar#d# Either property can be mentioned first#c# since neither depends on the other#d#",
  ],
  p7_CoordinationChildExplanation: [
    "These adjectives describe two separate states#d# Neither needs to take precedence over the other#d#",
  ],
  p7_CoordinationDayExplanation: [
    "These adjectives could also be joined by “and”#d# Reversing their order doesn't substantially change the underlying description#d#",
  ],
  p7_CoordinationFabricExplanation: [
    "Softness and smoothness are distinct qualities#d# When used together#c# the order of these descriptions is relatively flexible#d#",
  ],
  p7_CoordinationGardenExplanation: [
    "Similar descriptive qualities can be presented as a coordinated pair rather than a fixed sequence#d#",
  ],
  p7_CoordinationRoadExplanation: [
    "Each adjective independently describes the road#d# Coordination allows greater flexibility in their order depending on how the phrase sounds#d#",
  ],
  p7_CoordinationVoiceExplanation: [
    "Changing the order may shift the emphasis or rhythm of the phrase without substantially changing the meaning#d#",
  ],
  p7_CoordinationConstruct: [
    "[p7_PhraseA:#p7_CoordinationPhraseA#]" + "[p7_PhraseB:#p7_CoordinationPhraseB#]",
  ],
  p7_CoordinationPhraseA: ["#p7_First.a##c# #p7_Second# #p7_Noun#"],
  p7_CoordinationPhraseB: ["#p7_Second.a##c# #p7_First# #p7_Noun#"],

  // ================================================================
  // 2/5 COMPOUNDS
  // ================================================================

  p7_CompoundsSet: ["[p7_Type:compounds][p7_Label:Compounds & Categories][#p7_CompoundsExample#]"],
  p7_CompoundsExample: [
    "[#p7_CompoundsWine#]",
    "[#p7_CompoundsMedicine#]",
    "[#p7_CompoundsSpring#]",
    "[#p7_CompoundsPotato#]",
    "[#p7_CompoundsPiano#]",
    //
    "[#p7_CompoundsGreenhouse#]",
    "[#p7_CompoundsHotdog#]",
    "[#p7_CompoundsDarkroom#]",
    "[#p7_CompoundsBluebell#]",
    "[#p7_CompoundsLoudspeaker#]",
  ],

  p7_CompoundsWine: [
    "[p7_First:lovely][p7_Second:red][p7_NounA:wine][p7_NounB:bottle]" +
      "[#p7_CompoundsVariedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsWineExplanation#]",
  ],
  p7_CompoundsMedicine: [
    "[p7_First:cheap][p7_Second:cold][p7_NounA:medicine][p7_NounB:drink]" +
      "[#p7_CompoundsVariedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsMedicineExplanation#]",
  ],
  p7_CompoundsSpring: [
    "[p7_First:large][p7_Second:hot][p7_NounA:spring][p7_NounB:bath]" +
      "[#p7_CompoundsVariedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsVariedExplanation#]",
  ],
  p7_CompoundsPotato: [
    "[p7_First:delicious][p7_Second:sweet][p7_NounA:potato][p7_NounB:apple]" +
      "[#p7_CompoundsVariedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsVariedExplanation#]",
  ],
  p7_CompoundsPiano: [
    "[p7_First:small][p7_Second:grand][p7_NounA:piano][p7_NounB:building]" +
      "[#p7_CompoundsVariedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsPianoExplanation#]",
  ],

  p7_Category: ["#p7_Second# #p7_NounA#"],
  p7_Descriptor: ["#p7_Second# #p7_NounB#"],
  p7_CompoundsVariedConstruct: [
    "[p7_PhraseA:#p7_First.a# #p7_Category#]" + "[p7_PhraseB:#p7_First.a# #p7_Descriptor#]",
  ],

  p7_CompoundsVariedExplanation: [
    "#p7_CompoundsVaried01Explanation#",
    "#p7_CompoundsVaried02Explanation#",
    "#p7_CompoundsVaried03Explanation#",
  ],
  p7_CompoundsVaried01Explanation: [
    "In “#p7_Category#”#c# “#p7_Second#” helps identify a recognised kind of #p7_NounA#; it need not describe a property in the same way as in “#p7_Descriptor#”#d#",
  ],
  p7_CompoundsVaried02Explanation: [
    "The word “#p7_Second#” takes on a more specific meaning when paired with “#p7_NounA#”#d# With “#p7_NounB#”#c# it acts as an ordinary description#d#",
  ],
  p7_CompoundsVaried03Explanation: [
    "The term “#p7_Category#” represents a recognised category#c# so the two words form a unit#d# The adjectives describing the #p7_NounB# follow the usual ordering preferences#d#",
  ],
  p7_CompoundsMedicineExplanation: [
    "#p7_CompoundsVariedExplanation#",
    "#p7_CompoundsMedicineCustom#",
    "#p7_CompoundsMedicineCustom#",
    "#p7_CompoundsMedicineCustom#",
  ],
  p7_CompoundsWineExplanation: [
    "#p7_CompoundsVariedExplanation#",
    "#p7_CompoundsWineCustom#",
    "#p7_CompoundsWineCustom#",
    "#p7_CompoundsWineCustom#",
  ],
  p7_CompoundsPianoExplanation: [
    "#p7_CompoundsVariedExplanation#",
    "#p7_CompoundsPianoCustom#",
    "#p7_CompoundsPianoCustom#",
    "#p7_CompoundsPianoCustom#",
  ],
  p7_CompoundsMedicineCustom: [
    "In “cold medicine”#c# “cold” is a noun referring to an illness#d# In “cold drink” it is an adjective describing the temperature of the drink#d#",
  ],
  p7_CompoundsWineCustom: [
    "In “red wine”#c# red helps identify a recognised kind of wine; it need not describe the colour in exactly the same way as “red bottle”#d#",
  ],
  p7_CompoundsPianoCustom: [
    "How can something be both small and grand? In “grand piano”#c# the word “grand” identifies a type of instrument rather than expressing an opinion on its stature or presence#d#",
  ],
  //
  p7_CompoundsGreenhouse: [
    "[p7_First:small][p7_Second:green][p7_Noun:house]" +
      "[p7_Opening:#p7_First.a#]" +
      "[#p7_CompoundsJoinedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsJoinedExplanation#]",
  ],
  p7_CompoundsHotdog: [
    "[p7_First:poor][p7_Second:hot][p7_Noun:dog]" +
      "[p7_Opening:the #p7_First#]" +
      "[#p7_CompoundsJoinedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsHotdogExplanation#]",
  ],
  p7_CompoundsDarkroom: [
    "[p7_First:old][p7_Second:dark][p7_Noun:room]" +
      "[p7_Opening:#p7_First.a#]" +
      "[#p7_CompoundsJoinedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsJoinedExplanation#]",
  ],
  p7_CompoundsBluebell: [
    "[p7_First:little][p7_Second:blue][p7_Noun:bell]" +
      "[p7_Opening:#p7_First.a#]" +
      "[#p7_CompoundsJoinedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsBluebellExplanation#]",
  ],
  p7_CompoundsLoudspeaker: [
    "[p7_First:annoying][p7_Second:loud][p7_Noun:speaker]" +
      "[p7_Opening:the #p7_First#]" +
      "[#p7_CompoundsJoinedConstruct#]" +
      "[p7_Explanation:#p7_CompoundsJoinedExplanation#]",
  ],

  p7_Compound: ["#p7_Second##p7_Noun#"],
  p7_NonCompound: ["#p7_Second# #p7_Noun#"],
  p7_CompoundsJoinedConstruct: [
    "[p7_PhraseA:#p7_Opening# #p7_Compound#]" + "[p7_PhraseB:#p7_Opening# #p7_NonCompound#]",
  ],

  p7_CompoundsJoinedExplanation: [
    "#p7_CompoundsJoined01Explanation#",
    "#p7_CompoundsJoined02Explanation#",
    "#p7_CompoundsJoined03Explanation#",
  ],
  p7_CompoundsJoined01Explanation: [
    "Compound words can acquire meanings of their own#d# #p7_Compound.a.capitalize# has an established meaning#c# while #p7_NonCompound.a# is an ordinary description#d#",
  ],
  p7_CompoundsJoined02Explanation: [
    "#p7_Compound.a.capitalize# and #p7_NonCompound.a# differ by just one space#c# but what appears to be an adjective in one becomes part of the noun in the other#d#",
  ],
  p7_CompoundsJoined03Explanation: [
    "With “#p7_NonCompound#” the adjective describes the noun#d# In “#p7_Compound.a#” the two words work together to name something more specific#d#",
  ],
  p7_CompoundsHotdogExplanation: [
    "Has someone dropped their lunch#c# or is their dog in need of some shade? One contains a compound word#c# the other has an extra descriptor#d#",
  ],
  p7_CompoundsBluebellExplanation: [
    "Would you expect to find it growing in a woodland or hanging from a ribbon? The same words can name and describe quite different things#d#",
  ],

  // ================================================================
  // 3/5 CONTRASTIVE EMPHASIS
  // ================================================================

  p7_EmphasisSet: [
    "[p7_Type:emphasis][p7_Label:Contrastive Emphasis]" +
      "[#p7_EmphasisExample#][#p7_EmphasisConstruct#]",
  ],
  p7_EmphasisExample: [
    "[#p7_EmphasisSizeColour#]",
    "[#p7_EmphasisSizeAge#]",
    "[#p7_EmphasisAgeMaterial#]",
  ],
  p7_EmphasisSizeColour: [
    "[p7_First:#sizes#][p7_Second:#colours#][p7_Noun:#specimenNouns#]" +
      "[p7_Explanation:#p7_EmphasisSizeColourExplanation#]",
  ],
  p7_EmphasisSizeAge: [
    "[p7_First:#sizes#][p7_Second:#ages#][p7_Noun:#specimenNouns#]" +
      "[p7_Explanation:#p7_EmphasisSizeAgeExplanation#]",
  ],
  p7_EmphasisAgeMaterial: [
    "[p7_First:#ages#][#materialNounChoice#]" +
      "[p7_Second:#second#][p7_Noun:#noun#]" +
      "[p7_Explanation:#p7_EmphasisAgeMaterialExplanation#]",
  ],
  p7_EmphasisedAdjective: ["*#p7_Second#*"],
  p7_EmphasisConstruct: [
    "[p7_PhraseA:#p7_First.a# #p7_Second# #p7_Noun#]" +
      "[p7_PhraseB:#p7_EmphasisedAdjective.a# #p7_First# #p7_Noun#]",
  ],
  p7_EmphasisExplanation: [
    "Speakers sometimes change adjective order to emphasise a particular contrast#d# Without that emphasis#c# the usual order sounds more natural#d#",
    "Strong emphasis can sometimes change the usual adjective order#d# The second example sounds unusual without that emphasis#d#",
    "An adjective may be moved forward to draw attention to a particular property#d# Spoken emphasis can help justify the unusual order#d#",
  ],
  p7_EmphasisSizeColourExplanation: [
    "#p7_EmphasisExplanation#",
    "Suppose someone has correctly identified the size but not the colour#d# Moving “#p7_Second#” forward can help emphasise the correction#d#",
    "There may be several objects of the same size#d# Emphasising “#p7_Second#” draws attention to the property that distinguishes them#d#",
    "The speaker might be more concerned with the #p7_Noun# being #p7_Second# than with it being #p7_First##d# This can influence word order#d#",
  ],
  p7_EmphasisSizeAgeExplanation: [
    "#p7_EmphasisExplanation#",
    "If being #p7_Second# is particularly significant#c# the speaker may give that detail greater prominence by departing from the usual order#d#",
    "Size may already be apparent from the context#d# Bringing “#p7_Second#” forward places greater emphasis on the age of the object#d#",
    "The unusual position of “#p7_Second#” helps signal that age is the property the speaker particularly wishes to highlight#d#",
  ],
  p7_EmphasisAgeMaterialExplanation: [
    "#p7_EmphasisExplanation#",
    "If what the #p7_Noun# is made of matters more than its age#c# the speaker may give “#p7_Second#” greater prominence#d#",
    "Perhaps the material is unexpected#d# Placing “#p7_Second#” first and stressing it can draw attention to this detail#d#",
    "The important distinction may be between #p7_Second.a# object and one made from another material#d# Emphasis can affect the preferred order#d#",
  ],

  // ================================================================
  // 4/5 STRUCTURAL AMBIGUITY
  // ================================================================

  p7_AmbiguitySet: ["[p7_Type:ambiguity][p7_Label:Structural Ambiguity][#p7_AmbiguityExample#]"],
  p7_AmbiguityExample: ["[#p7_AmbiguitySetup#][#p7_AmbiguityConstruct#]"],

  p7_AmbiguitySetup: [
    "[p7_Adj:small][p7_NounA:animal][p7_NounAForm:animals][p7_NounB:hospital][p7_Relation:for]",
    "[p7_Adj:old][p7_NounA:book][p7_NounAForm:books][p7_NounB:shop][p7_Relation:selling]",
    "[p7_Adj:crowded][p7_NounA:bus][p7_NounAForm:buses][p7_NounB:stop][p7_Relation:serving]",
    "[p7_Adj:dirty][p7_NounA:laundry][p7_NounAForm:laundry][p7_NounB:basket][p7_Relation:for]",
    "[p7_Adj:wooden][p7_NounA:toy][p7_NounAForm:toys][p7_NounB:box][p7_Relation:for storing]",
    "[p7_Adj:scary][p7_NounA:movie][p7_NounAForm:movies][p7_NounB:theatre][p7_Relation:showing]",
    "[p7_Adj:red][p7_NounA:wine][p7_NounAForm:wine][p7_NounB:glass][p7_Relation:holding]",
    "[p7_Adj:hot][p7_NounA:tea][p7_NounAForm:tea][p7_NounB:cup][p7_Relation:containing]",
    "[p7_Adj:green][p7_NounA:fruit][p7_NounAForm:fruit][p7_NounB:bowl][p7_Relation:containing]",
  ],
  p7_AmbiguityConstruct: [
    "[p7_PhraseA:#p7_AmbiguityPhraseA.a#]" +
      "[p7_PhraseB:#p7_AmbiguityPhraseB.a#]" +
      "[p7_Explanation:#p7_AmbiguityExplanation#]",
  ],
  p7_AmbiguityPhraseA: ["‹#p7_Adj# #p7_NounA#› #p7_NounB#"],
  p7_AmbiguityPhraseB: ["#p7_Adj# ‹#p7_NounA# #p7_NounB#›"],
  p7_AmbiguityExplanation: [
    "Is it #p7_NounB.a# #p7_Relation# #p7_Adj# #p7_NounAForm##c# or #p7_Adj.a# #p7_NounB# #p7_Relation# #p7_NounAForm#? #p7_AmbiguityComment#",
    "Does “#p7_Adj#” describe the #p7_NounAForm# or the #p7_NounB#? #p7_AmbiguityComment#",
  ],
  p7_AmbiguityComment: [
    "The #p7_AmbiguityGrouping# determines how the phrase is #p7_AmbiguityInterpreted##d#",
    "The adjective can modify either noun#c# depending on how the words are grouped#d#",
    "The same words allow two different grammatical structures#d#",
    "The word order remains unchanged#c# but the #p7_AmbiguityGrouping# differs#d#",
    "The ambiguity arises from #p7_AmbiguitySource# rather than word order#d#",
    "Context may help establish which noun the adjective modifies#d#",
    "Two interpretations are possible without rearranging a single word#d#",
  ],
  p7_AmbiguityGrouping: ["grammatical structure", "grouping of the words", "underlying structure"],
  p7_AmbiguityInterpreted: ["interpreted", "read", "understood"],
  p7_AmbiguitySource: [
    "the grouping of the words",
    "the relationship between the words",
    "which noun the adjective modifies",
  ],

  // ================================================================
  // 5/5 SUBJECTIVITY
  // ================================================================

  p7_SubjectivitySet: [
    "[p7_Type:subjectivity][p7_Label:Subjectivity]" +
      "[#p7_SubjectivityExample#][#p7_SubjectivityConstruct#]",
  ],
  p7_SubjectivityExample: [
    "[#p7_SubjectivityColour#]",
    "[#p7_SubjectivityMaterial#]",
    "[#p7_SubjectivitySize#]",
  ],
  p7_SubjectivityColour: [
    "[p7_First:#p7_SubjectivityOpinions#][p7_Second:#colours#][p7_Noun:#specimenNouns#]" +
      "[p7_Explanation:#p7_SubjectivityColourExplanation#]",
  ],
  p7_SubjectivityMaterial: [
    "[p7_First:#p7_SubjectivityOpinions#][#materialNounChoice#]" +
      "[p7_Second:#second#][p7_Noun:#noun#]" +
      "[p7_Explanation:#p7_SubjectivityMaterialExplanation#]",
  ],
  p7_SubjectivitySize: [
    "[p7_First:#p7_SubjectivityOpinions#][p7_Second:#sizes#][p7_Noun:#specimenNouns#]" +
      "[p7_Explanation:#p7_SubjectivitySizeExplanation#]",
  ],
  p7_SubjectivityOpinions: [
    "beautiful",
    "charming",
    "delightful",
    "dreadful",
    "hideous",
    "lovely",
    "magnificent",
    "terrible",
    "ugly",
    "wonderful",
  ],
  p7_SubjectivityConstruct: [
    "[p7_PhraseA:#p7_First.a# #p7_Second# #p7_Noun#]" +
      "[p7_PhraseB:#p7_Second.a# #p7_First# #p7_Noun#]",
  ],

  p7_SubjectivityExplanation: [
    "Adjective order may reflect degrees of subjectivity rather than fixed categories alone#d# More personal judgements tend to appear farther from the noun#d#",
    "Relative subjectivity offers another way to understand adjective order#d# Properties that people are more likely to agree upon tend to appear closer to the noun#d#",
    "The familiar ordering pattern may arise partly from how subjective each description is#d# It is a tendency rather than a strict grammatical rule#d#",
    "Rather than memorising adjective categories#c# consider how much each description depends on personal judgement#d# This may help predict their preferred order#d#",
  ],
  p7_SubjectivityColourExplanation: [
    "#p7_SubjectivityExplanation#",
    "Two people might agree that the #p7_Noun# is #p7_Second# but disagree that it is #p7_First##d# This difference in subjectivity may help explain the preferred order#d#",
    "Describing something as #p7_First# invites more personal judgement than identifying its colour#d# Adjective order tends to reflect this distinction#d#",
  ],
  p7_SubjectivityMaterialExplanation: [
    "#p7_SubjectivityExplanation#",
    "Whether the #p7_Noun# is #p7_First# is open to debate#c# but its material is less so#d# Less subjective descriptions tend to sit closer to the noun#d#",
    "The material is a property of the object; describing it as #p7_First# depends more on the observer#d# This distinction may help explain adjective order#d#",
  ],
  p7_SubjectivitySizeExplanation: [
    "#p7_SubjectivityExplanation#",
    "Even size involves some personal judgement#d# What matters may be the relative subjectivity of the two adjectives rather than their category alone#d#",
    "What counts as “#p7_Second#” depends partly on context#d# Subjectivity is a spectrum and adjective order may reflect these differences in degree#d#",
  ],

  // ================================================================
  // p8 refresher and colophon
  // ================================================================

  p8_ReferenceIntro: ["#p8_ReferenceOpening# #p8_ReferenceEnding#"],
  p8_ReferenceOpening: [
    "Keep this reference close to hand",
    "Consult this reference thoroughly",
    "Refer to the following sequence",
    "Keep these instructions readily available",
    "Use this guide with appropriate caution",
    "Carefully review this list",
    "Consult the recommended sequence",
    "Refer to this chart immediately",
    "Keep this chart within easy reach",
    "Refer to this guide as necessary",
    "Have this reference available",
    "Return to this page",
  ],
  p8_ReferenceEnding: [
    "when faced with an unreasonable number of adjectives.",
    "in the event of excessive adjective use.",
    "when adjectives begin to accumulate.",
    "should the descriptions become unwieldy.",
    "when confronted by an unruly collection of adjectives.",
    "in cases of unexpected descriptive complexity.",
    "when ordinary descriptions exceed capacity.",
    "in the presence of too many adjectives.",
    "at the first sign of adjectival excess.",
    "before attempting further description.",
    "in the event of descriptive uncertainty.",
    "when adjective order becomes a matter of concern.",
  ],

  // ================================================================
  // JSON output formatting
  // ================================================================

  origin: [
    "#" +
      // p2–4: specimens and answers
      "[#scheduleSet#][#orderOneSet#][#orderTwoSet#][#orderThreeSet#]" +
      // p5: adjective classification
      "[p5_Opinion:][p5_Size:][p5_Quality:][p5_Age:][p5_Shape:][p5_Colour:][p5_Origin:][p5_Material:][p5_Purpose:]" +
      "[#p5_NounSet#][#chooseCount#]" +
      // p6: adjective transposition
      "[#p6_Set#][p6_NounChosen:#p6_Noun#][#p6_OneSet#][#p6_ThreeSet#]" +
      // p7: complications
      "[#p7_Case#]" +
      // assemble document
      "document#",
  ],
  document: [
    `{
      "specimens": {
        "one": {
          "pair": #onePair.json#,
          "noun": #oneNoun.json#,
          "first": {
            "word": #oneFirst.json#,
            "category": #oneFirstCategory.json#
          },
          "second": {
            "word": #oneSecond.json#,
            "category": #oneSecondCategory.json#
          },
          "correct": #oneCorrect.json#,
          "incorrect": #oneIncorrect.json#,
          "optionA": #oneOptionA.json#,
          "optionB": #oneOptionB.json#,
          "answer": #oneAnswer.json#
        },
        "two": {
          "pair": #twoPair.json#,
          "noun": #twoNoun.json#,
          "first": {
            "word": #twoFirst.json#,
            "category": #twoFirstCategory.json#
          },
          "second": {
            "word": #twoSecond.json#,
            "category": #twoSecondCategory.json#
          },
          "correct": #twoCorrect.json#,
          "incorrect": #twoIncorrect.json#,
          "optionA": #twoOptionA.json#,
          "optionB": #twoOptionB.json#,
          "answer": #twoAnswer.json#
        },
        "three": {
          "pair": #threePair.json#,
          "noun": #threeNoun.json#,
          "first": {
            "word": #threeFirst.json#,
            "category": #threeFirstCategory.json#
          },
          "second": {
            "word": #threeSecond.json#,
            "category": #threeSecondCategory.json#
          },
          "correct": #threeCorrect.json#,
          "incorrect": #threeIncorrect.json#,
          "optionA": #threeOptionA.json#,
          "optionB": #threeOptionB.json#,
          "answer": #threeAnswer.json#
        }
      },
      "pages": {
        "p1": {
          "title": #p1_Title.a.title.json#,
          "warning": #p1_Warning.json#
        },
        "p2": {
          "introduction": #p2_Introduction.json#,
          "instruction": #p2_Instruction.json#
        },
        "p3": {
          "introduction": #p3_Introduction.json#,
          "closing": #p3_Closing.json#
        },
        "p5": {
          "layout": #p5_Layout.json#,
          "count": #p5_Count#,
          "noun": #p5_Noun.json#,
          "phrase": #p5_Phrase.a.json#,
          "adjectives": {
            "Opinion": #p5_Opinion.json#,
            "Size": #p5_Size.json#,
            "Quality": #p5_Quality.json#,
            "Age": #p5_Age.json#,
            "Shape": #p5_Shape.json#,
            "Colour": #p5_Colour.json#,
            "Origin": #p5_Origin.json#,
            "Material": #p5_Material.json#,
            "Purpose": #p5_Purpose.json#
          }
        },
        "p6": {
          "introduction": #p6_Introduction.json#,
          "noun": #p6_NounChosen.json#,
          "reference": {
            "a": #p6_A.json#, "b": #p6_B.json#,
            "c": #p6_C.json#, "d": #p6_D.json#
          },
          "one": {
            "operation": #p6_OneOperation.json#,
            "a": #p6_OneA.json#, "b": #p6_OneB.json#,
            "c": #p6_OneC.json#, "d": #p6_OneD.json#
          },
          "three": {
            "operation": #p6_ThreeOperation.json#,
            "a": #p6_ThreeA.json#, "b": #p6_ThreeB.json#,
            "c": #p6_ThreeC.json#, "d": #p6_ThreeD.json#
          }
        },
        "p7": {
          "type": #p7_Type.json#,
          "label": #p7_Label.json#,
          "phraseA": #p7_PhraseA.json#,
          "phraseB": #p7_PhraseB.json#,
          "explanation": #p7_Explanation.json#
        },
        "p8": {
          "referenceIntro": #p8_ReferenceIntro.json#
        }
      }
    }`,
  ],
};
