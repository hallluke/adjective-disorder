"use strict";

const zineGrammar = {
  c: ["§"], //workaround for commas splitting actions
  d: ["¶"], //workaround for periods splitting actions
  // ================================================================
  // 1. SPECIMEN SHARED VOCABULARY (used by several adjective-pair sets)
  // ================================================================

  sizes: ["small", "tiny", "large"],
  colours: ["blue", "green", "yellow"],
  ages: ["new", "antique", "ancient"],
  materials: ["wooden", "metal", "plastic"],
  // Nouns reserved for the size + age category pair.
  laterNouns: ["lamp", "suitcase"],
  furnitureNouns: ["chair", "table"],

  // Specific overrides are possible: cars have their own colour list;
  // bicycles use the shared colours list in bicycleSet below.
  carColours: ["blue", "green", "silver"],

  // ================================================================
  // 2. SPECIMEN SETS — choose category pair, adjectives and noun
  // ================================================================

  // 'first' and 'second' always follow conventional adjective order.
  sizeColourSet: [
    "[first:#sizes#][firstCategory:size]" +
      "[secondCategory:colour]" +
      "[#vehicleSet#][pair:size + colour]",
  ],
  ageMaterialSet: [
    "[first:#ages#][firstCategory:age]" +
      "[second:#materials#][secondCategory:material]" +
      "[noun:#furnitureNouns#][pair:age + material]",
  ],
  sizeAgeSet: [
    "[first:#sizes#][firstCategory:size]" +
      "[second:#ages#][secondCategory:age]" +
      "[noun:#laterNouns#][pair:size + age]",
  ],

  vehicleSet: ["[#carSet#]", "[#bicycleSet#]"],
  carSet: ["[noun:car][second:#carColours#]"], //used only in colours - override
  bicycleSet: ["[noun:bicycle][second:#colours#]"], //used only in colours - override

  // ================================================================
  // 3. CAPTURE GENERATED SPECIMENS
  // ================================================================

  // Copy each specimen's selections into its own numbered symbols
  // before selecting the next category pair.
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

  // Choose the order of the three adjective-category pairs.
  scheduleSet: [
    "[#sizeColourSet#][#captureOne#][#ageMaterialSet#][#captureTwo#][#sizeAgeSet#][#captureThree#]",
    "[#sizeColourSet#][#captureOne#][#sizeAgeSet#][#captureTwo#][#ageMaterialSet#][#captureThree#]",
    "[#ageMaterialSet#][#captureOne#][#sizeColourSet#][#captureTwo#][#sizeAgeSet#][#captureThree#]",
    "[#ageMaterialSet#][#captureOne#][#sizeAgeSet#][#captureTwo#][#sizeColourSet#][#captureThree#]",
    "[#sizeAgeSet#][#captureOne#][#sizeColourSet#][#captureTwo#][#ageMaterialSet#][#captureThree#]",
    "[#sizeAgeSet#][#captureOne#][#ageMaterialSet#][#captureTwo#][#sizeColourSet#][#captureThree#]",
  ],

  // ================================================================
  // 5. PHRASE CONSTRUCTION AND ANSWER ORDER
  // ================================================================

  // .a adds a/an before the first adjective (spelling-based approximation).
  correct: ["#first.a# #second# #noun#"],
  incorrect: ["#second.a# #first# #noun#"],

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
  // 6. PAGE-SPECIFIC PROSE (expand only when assembling the edition)
  // ================================================================

  // P1
  p1_Sizes: [
    "abridged",
    "brief",
    "compact",
    "concise",
    "condensed",
    "miniature",
    "pocket-sized",
    "portable",
    "summarised",
    "travel",
  ],
  p1_Assessments: [
    "amended",
    "archived",
    "complete",
    "comprehensive",
    "definitive",
    "deprecated",
    "detailed",
    "exhaustive",
    "illustrative",
    "incomplete",
    "interim",
    "internal",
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
    "limited-issue",
    "proprietary",
    "regulation",
    "reprinted",
    "restricted",
    "sanctioned",
    "special-issue",
    "standard-issue",
    "surplus",
    "top-secret",
  ],
  p1_Nouns: [
    //manifest statute rubric framework dossier
    "archival register",
    "compliance ledger",
    "diagnostic standard",
    "field directory",
    "field guide",
    "instruction booklet",
    "introductory packet",
    "linguistic mandate",
    "operating directive",
    "policy handbook",
    "procedural docket",
    "reference manual",
    "grammatical charter",
    "safety protocol",
    "service reference",
    "specimen catalogue",
    "statutory ordinance",
    "technical index",
    "training manual",
  ],
  p1_TitleOrder: ["#p1_Size# #p1_Assessment# #p1_Issue#"],
  // temp
  p1_TitleOrder2: [
    "#p1_Issue# #p1_Size# #p1_Assessment#",
    "#p1_Assessment# #p1_Issue# #p1_Size#",
    "#p1_Size# #p1_Assessment# #p1_Issue#",
    "#p1_Assessment# #p1_Size# #p1_Issue#",
    "#p1_Issue# #p1_Assessment# #p1_Size#",
  ],
  p1_Title: [
    "#[p1_Size:#p1_Sizes#]" +
      "[p1_Assessment:#p1_Assessments#]" +
      "[p1_Issue:#p1_Issues#]" +
      "p1_TitleOrder# #p1_Nouns#",
  ],
  //
  p1_Warning: [
    "Some descriptions have been deliberately #p1_Mishandled#.",
    "Please read all adjectives in the order #p1_Provided#.",
    "Incorrect word order may be #p1_Detected# without specialist equipment.",
  ],
  p1_Mishandled: ["mishandled", "misfiled", "rearranged"],
  p1_Provided: ["provided", "printed", "specified"],
  p1_Detected: ["detected", "identified", "recognised"],

  // P2
  p2_Introduction: ["#p2_Examination# #p2_Warning#", "#p2_Examination# #p2_Encouragement#"],
  p2_Examination: [
    "Examine these specimens.",
    "Consider the following descriptions.",
    "Read both phrases aloud.",
  ],
  p2_Warning: [
    "Do not consult a grammar book.",
    "Outside assistance is discouraged.",
    "Please refrain from checking the rules.",
  ],
  p2_Encouragement: [
    "Trust your first instinct.",
    "Your initial discomfort may be informative.",
    "No specialist training is required.",
  ],
  //
  p2_Instruction: [
    "Please select the less suspicious description.",
    "Choose whichever description sounds more natural.",
    "Identify the wording least likely to alarm a grammarian.",
  ],

  // P3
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
  //
  p3_Closing: ["#p3_Question#", "#p3_Reassurance# But can you tell why?", "#p3_Observation#"],

  p3_Question: [
    "Do you know why?",
    "Can you explain the difference?",
    "What makes one version sound more natural?",
  ],
  p3_Reassurance: [
    "No formal training should be necessary.",
    "No specialist knowledge is required.",
    "A detailed explanation is not yet necessary.",
  ],
  p3_Observation: ["Most #p3_Speakers# can #p3_Detect# the #p3_Disturbance#, can you?"],
  p3_Speakers: ["speakers", "people", "readers"],
  p3_Detect: ["detect", "recognise", "sense"],
  p3_Disturbance: ["disturbance", "irregularity", "difference"],

  // ================================================================
  // P5 — EVERYBODY SHUFFLIN'
  // ================================================================

  // layout choice
  p5_Layout: ["grid", "vertical", "diagonal"],
  // word lists (can be over-written)
  p5_Opinion_List: ["awesome", "boring"], //"reliable", "bespoke"
  p5_Size_List: ["big", "tiny", "enormous"],
  p5_Quality_List: ["smooth", "hard", "shiny"],
  p5_Age_List: ["old", "new", "antediluvian"],
  p5_Shape_List: ["square", "round", "cylindrical"],
  p5_Colour_List: ["orange", "green", "ultramarine"],
  p5_Origin_List: ["Welsh", "Mesopotamian"],
  p5_Material_List: ["wooden", "steel", "polyurethane"],
  //p5_Purpose_List: ["generic01", "generic02"], //for deletion, included in noun-pairing lists
  //p5_Noun_List: ["pan", "shoes"], //as above
  // New nouns & purpose-adjectives
  p5_NounSet: [
    "#p5_FurnitureSet#",
    "#p5_ClothingSet#",
    "#p5_LightingSet#",
    "#p5_ContainerSet#",
    "#p5_KitchenSet#",
    "#p5_ProtectiveSet#",
  ],
  p5_FurnitureSet: ["[p5_Noun:#p5_FurnitureNouns#][p5_PurposeCandidate:#p5_FurniturePurposes#]"],
  p5_ClothingSet: ["[p5_Noun:#p5_ClothingNouns#][p5_PurposeCandidate:#p5_ClothingPurposes#]"],
  p5_LightingSet: ["[p5_Noun:#p5_LightingNouns#][p5_PurposeCandidate:#p5_LightingPurposes#]"],
  p5_ContainerSet: ["[p5_Noun:#p5_ContainerNouns#][p5_PurposeCandidate:#p5_ContainerPurposes#]"],
  p5_KitchenSet: ["[p5_Noun:#p5_KitchenNouns#][p5_PurposeCandidate:#p5_KitchenPurposes#]"],
  p5_ProtectiveSet: ["[p5_Noun:#p5_ProtectiveNouns#][p5_PurposeCandidate:#p5_ProtectivePurposes#]"],
  p5_FurnitureNouns: ["chair", "table", "bench"],
  p5_FurniturePurposes: ["dining", "camping", "garden"],
  p5_ClothingNouns: ["shoe", "sock", "jacket"],
  p5_ClothingPurposes: ["running", "hiking", "cycling"],
  p5_LightingNouns: ["lamp", "light", "lantern"],
  p5_LightingPurposes: ["reading", "camping", "emergency"],
  p5_ContainerNouns: ["bag", "box", "basket"],
  p5_ContainerPurposes: ["shopping", "storage", "laundry"],
  p5_KitchenNouns: ["pan", "dish", "tray"],
  p5_KitchenPurposes: ["baking", "roasting", "serving"],
  p5_ProtectiveNouns: ["glove", "mask", "helmet"],
  p5_ProtectivePurposes: ["skiing", "cycling", "welding"],
  // combined whole phrase
  p5_Phrase:
    "#p5_Opinion##p5_Size##p5_Quality##p5_Age##p5_Shape##p5_Colour##p5_Origin##p5_Material##p5_Purpose##p5_Noun#",
  // 5 or 6
  chooseCount: ["[p5_Count:5]#s0_5#", "[p5_Count:6]#s0_6#"],
  // weighted paths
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
  // P6
  // ================================================================

  // intro phrase
  p6_Introduction: ["#p6_Orderly.a.capitalize# description, #p6_Method# #p6_Disordered#."],
  p6_Orderly: ["orderly", "conventional", "properly arranged"],
  p6_Method: [
    "systematically",
    "deliberately",
    "progressively",
    "methodically",
    "increasingly",
    "steadily",
  ],
  p6_Disordered: ["disordered", "disrupted", "rearranged", "disturbed"],

  // word lists
  p6_Set: ["#p6_SetOne#", "#p6_SetTwo#", "#p6_SetThree#"],
  p6_SetOne: ["[p6_A:#p6_Opinions#][p6_B:#p6_Sizes#][p6_C:#p6_Colours#][p6_D:#p6_Materials#]"],
  p6_SetTwo: ["[p6_A:#p6_Opinions#][p6_B:#p6_Ages#][p6_C:#p6_Shapes#][p6_D:#p6_Colours#]"],
  p6_SetThree: ["[p6_A:#p6_Sizes#][p6_B:#p6_Ages#][p6_C:#p6_Colours#][p6_D:#p6_Materials#]"],
  p6_Opinions: ["nice", "odd", "ugly"],
  p6_Sizes: ["big", "tiny", "small"],
  p6_Ages: ["old", "new", "vintage"],
  p6_Shapes: ["round", "flat", "square"],
  p6_Colours: ["blue", "red", "green"],
  p6_Materials: ["wooden", "metal", "steel"],
  p6_Noun: ["chair", "box", "lamp"],
  //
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
  // P7 — LINGUISTIC COMPLICATIONS
  // ================================================================

  // 1. SELECT CASE TYPE
  // Comment out alternatives here to restrict debugging.
  p7_Case: [
    "[#p7_CoordinationSet#]",
    "[#p7_CompoundsSet#]",
    "[#p7_EmphasisSet#]",
    "[#p7_AmbiguitySet#]",
    "[#p7_SubjectivitySet#]",
  ],

  // ================================================================
  // COORDINATION
  // ================================================================

  p7_CoordinationSet: ["[p7_Type:coordination][p7_Label:Coordination][#p7_CoordinationExample#]"],
  p7_CoordinationExample: ["[#p7_CoordinationChair#]", "[#p7_CoordinationRoom#]"],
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
  p7_CoordinationConstruct: [
    "[p7_PhraseA:#p7_CoordinationPhraseA#]" + "[p7_PhraseB:#p7_CoordinationPhraseB#]",
  ],
  p7_CoordinationPhraseA: ["#p7_First.a##c# #p7_Second# #p7_Noun#"],
  p7_CoordinationPhraseB: ["#p7_Second.a##c# #p7_First# #p7_Noun#"],
  p7_CoordinationChairExplanation: [
    "With coordinate descriptions#c# a comma or “and” can connect adjectives#d# Their order may be more flexible#c# though the tone can change#d#",
  ],
  p7_CoordinationRoomExplanation: [
    "Two similar descriptive judgements can behave differently from a string of independent category labels#d#",
  ],

  // ================================================================
  // COMPOUNDS
  // ================================================================

  p7_CompoundsSet: ["[p7_Type:compounds][p7_Label:Compounds & Categories][#p7_CompoundsExample#]"],
  p7_CompoundsExample: ["[#p7_CompoundsWine#]", "[#p7_CompoundsGreenhouse#]"],
  p7_CompoundsWine: [
    "[p7_PhraseA:#p7_CompoundsWinePhraseA#]" +
      "[p7_PhraseB:#p7_CompoundsWinePhraseB#]" +
      "[p7_Explanation:#p7_CompoundsWineExplanation#]",
  ],
  p7_CompoundsGreenhouse: [
    "[p7_PhraseA:#p7_CompoundsGreenhousePhraseA#]" +
      "[p7_PhraseB:#p7_CompoundsGreenhousePhraseB#]" +
      "[p7_Explanation:#p7_CompoundsGreenhouseExplanation#]",
  ],
  p7_CompoundsWinePhraseA: ["a lovely red wine"],
  p7_CompoundsWinePhraseB: ["a lovely red bottle"],
  p7_CompoundsGreenhousePhraseA: ["a small greenhouse"],
  p7_CompoundsGreenhousePhraseB: ["a small green house"],
  p7_CompoundsWineExplanation: [
    "In “red wine”#c# red helps identify a recognised kind of wine; it need not describe the colour in exactly the same way as “red bottle”#d#",
  ],
  p7_CompoundsGreenhouseExplanation: [
    "A greenhouse and a green house are not equivalent#d# Word boundaries and conventional meanings matter#d#",
  ],

  // ================================================================
  // CONTRASTIVE EMPHASIS
  // ================================================================

  p7_EmphasisSet: ["[p7_Type:emphasis][p7_Label:Contrastive Emphasis][#p7_EmphasisExample#]"],
  p7_EmphasisExample: ["[#p7_EmphasisCar#]", "[#p7_EmphasisBalloon#]"],
  p7_EmphasisCar: [
    "[p7_PhraseA:#p7_EmphasisCarPhraseA#]" +
      "[p7_PhraseB:#p7_EmphasisCarPhraseB#]" +
      "[p7_Explanation:#p7_EmphasisCarExplanation#]",
  ],
  p7_EmphasisBalloon: [
    "[p7_PhraseA:#p7_EmphasisBalloonPhraseA#]" +
      "[p7_PhraseB:#p7_EmphasisBalloonPhraseB#]" +
      "[p7_Explanation:#p7_EmphasisBalloonExplanation#]",
  ],
  p7_EmphasisCarPhraseA: ["a small blue car"],
  p7_EmphasisCarPhraseB: ["a *blue* small car"],
  p7_EmphasisBalloonPhraseA: ["a big red balloon"],
  p7_EmphasisBalloonPhraseB: ["a *red* big balloon"],
  p7_EmphasisCarExplanation: [
    "Speakers sometimes change adjective order to emphasise a particular contrast#d# Without that emphasis#c# the usual order sounds more natural#d#",
  ],
  p7_EmphasisBalloonExplanation: [
    "Strong emphasis can sometimes change the usual adjective order#d# The second example sounds unusual without that emphasis#d#",
  ],

  // ================================================================
  // STRUCTURAL AMBIGUITY
  // ================================================================

  p7_AmbiguitySet: ["[p7_Type:ambiguity][p7_Label:Structural Ambiguity][#p7_AmbiguityExample#]"],
  p7_AmbiguityExample: ["[#p7_AmbiguitySetup#][#p7_AmbiguityConstruct#]"],

  // Each curated entry supplies a complete, compatible triple,
  // the noun form needed for the explanation, and its relationship.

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
    "Is it #p7_NounB.a# #p7_Relation# #p7_Adj# #p7_NounAForm##c# or #p7_Adj.a# #p7_NounB# #p7_Relation# #p7_NounAForm#?",
  ],

  // ================================================================
  // SUBJECTIVITY
  // ================================================================

  p7_SubjectivitySet: ["[p7_Type:subjectivity][p7_Label:Subjectivity][#p7_SubjectivityExample#]"],
  p7_SubjectivityExample: ["[#p7_SubjectivityColour#]", "[#p7_SubjectivityMaterial#]"],
  p7_SubjectivityColour: [
    "[p7_First:dreadful][p7_Second:blue][p7_Noun:chair]" +
      "[p7_Explanation:#p7_SubjectivityColourExplanation#]" +
      "[#p7_SubjectivityConstruct#]",
  ],
  p7_SubjectivityMaterial: [
    "[p7_First:wonderful][p7_Second:wooden][p7_Noun:table]" +
      "[p7_Explanation:#p7_SubjectivityMaterialExplanation#]" +
      "[#p7_SubjectivityConstruct#]",
  ],
  p7_SubjectivityConstruct: [
    "[p7_PhraseA:#p7_SubjectivityPhraseA#]" + "[p7_PhraseB:#p7_SubjectivityPhraseB#]",
  ],
  p7_SubjectivityPhraseA: ["#p7_First.a# #p7_Second# #p7_Noun#"],
  p7_SubjectivityPhraseB: ["#p7_Second.a# #p7_First# #p7_Noun#"],
  p7_SubjectivityColourExplanation: [
    "“Dreadful” is a judgement; “blue” is a more directly observable property#d# One explanation for ordering preferences is that more subjective descriptions tend to stand farther from the noun#d#",
  ],
  p7_SubjectivityMaterialExplanation: [
    "What it is made from often helps identify an object more directly than whether somebody considers it wonderful#d#",
  ],

  //P8
  p8_ReferenceIntro: ["#p8_ReferenceOpening# #p8_ReferenceEnding#"],
  p8_ReferenceOpening: [
    "Keep this small reference close to hand",
    "Consult this reference thoroughly",
    "Refer to the following sequence",
    "Keep these instructions readily available",
    "Use this guide with appropriate caution",
    "Carefully review this list",
    "Consult the prescribed order",
    "Refer to this chart immediately",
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
  ],

  // ================================================================
  // 7. PUBLICATION OUTPUT
  // ================================================================

  origin: [
    "#[p5_Opinion:][p5_Size:][p5_Quality:][p5_Age:][p5_Shape:][p5_Colour:][p5_Origin:][p5_Material:][p5_Purpose:][#p5_NounSet#][#p6_Set#][p6_NounChosen:#p6_Noun#][#p6_OneSet#][#p6_ThreeSet#][#chooseCount#][#scheduleSet#][#orderOneSet#][#orderTwoSet#][#orderThreeSet#][#p7_Case#]document#",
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
