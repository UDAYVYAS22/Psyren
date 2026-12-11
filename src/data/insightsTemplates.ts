/* ==========================================================================
   Insights Templates & Smart Suggestions
   ============================================================================ */

import type { InsightHighlight, InsightSuggestion } from '../types';

// ============================================================================
// Weekly Summary Templates
// ============================================================================

export const INSIGHT_TEMPLATES = {
  // Opening phrases
  openings: [
    "Here's your weekly health snapshot!",
    "Let's look at how your week went.",
    "Your weekly check-in is ready!",
    "Time for your weekly health roundup.",
    "Here's what you accomplished this week.",
  ],
  openingsHi: [
    "यह रहा आपका साप्ताहिक स्वास्थ्य सारांश!",
    "आइए देखते हैं आपका सप्ताह कैसा गया।",
    "आपकी साप्ताहिक जांच तैयार है!",
    "आपके साप्ताहिक स्वास्थ्य राउंडअप का समय।",
    "यह रहा आपने इस सप्ताह क्या हासिल किया।",
  ],
  openingsOr: [
    "ଏଠାରେ ଆପଣଙ୍କର ସପ୍ତାହିକ ସ୍ୱାସ୍ଥ୍ୟ ସାରାଂଶ!",
    "ଆସନ୍ତୁ ଦେଖିବା ଆପଣଙ୍କର ସପ୍ତାହ କେମିତି ଗଲା।",
    "ଆପଣଙ୍କର ସପ୍ତାହିକ ଯାଞ୍ଚ ପ୍ରସ୍ତୁତ!",
    "ଆପଣଙ୍କର ସପ୍ତାହିକ ସ୍ୱାସ୍ଥ୍ୟ ରାଉଣ୍ଡଅପର ସମୟ।",
    "ଏଠାରେ ଆପଣ ଏହି ସପ୍ତାହରେ କଣ ସାଧନ କଲେ।",
  ],

  // Water highlights
  water: {
    improved: [
      "You drank more water this week — great job staying hydrated!",
      "Your water intake improved by {change}% compared to last week.",
      "You hit your water goal {count} days this week!",
      "Drinking {avg}ml daily on average — keep it up!",
    ],
    improvedHi: [
      "आपने इस हफ्ते ज्यादा पानी पिया — हाइड्रेटेड रहने के लिए शाबाश!",
      "पिछले हफ्ते की तुलना में आपका पानी पीना {change}% बेहतर हुआ।",
      "आपने इस हफ्ते {count} दिन पानी का लक्ष्य पूरा किया!",
      "औसतन रोज {avg}ml पानी पिया — ऐसे ही जारी रखें!",
    ],
    improvedOr: [
      "ଆପଣ ଏହି ସପ୍ତାହରେ ଅଧିକ ପାଣି ପିଲେ — ହାଇଡ୍ରେଟେଡ୍ ରହିବାରେ ବହୁତ ଭଲ!",
      "ଗତ ସପ୍ତାହର ତୁଳନାରେ ଆପଣଙ୍କର ପାଣି ପିବା {change}% ଉନ୍ନତି ପାଇଛି।",
      "ଆପଣ ଏହି ସପ୍ତାହରେ {count} ଦିନ ପାଣି ଲକ୍ଷ୍ୟ ସମାପ୍ତ କଲେ!",
      "ଔସତାନ୍ ପ୍ରତିଦିନ {avg}ml ପାଣି ପିଲେ — ଏହି ପଦ୍ଧତି ଚାଲୁ ରଖନ୍ତୁ!",
    ],
    declined: [
      "Water intake dropped a bit this week. Try keeping a bottle handy!",
      "You drank {change}% less water. Set a reminder to sip regularly.",
      "Only {count} days hitting water goal. A bottle on your desk helps!",
    ],
    declinedHi: [
      "इस हफ्ते पानी पीना थोड़ा कम हुआ। बोतल पास रखने की कोशिश करें!",
      "आपने {change}% कम पानी पिया। नियमित घूंट पीने का रिमाइंडर लगाएं।",
      "सिर्फ {count} दिन पानी का लक्ष्य पूरा हुआ। डेस्क पर बोतल रखने से मदद मिलती है!",
    ],
    declinedOr: [
      "ଏହି ସପ୍ତାହରେ ପାଣି ପିବା କିଛି କମ୍ ହୋଇଛି। ବୋତଲ ପାଖରେ ରଖିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ!",
      "ଆପଣ {change}% କମ ପାଣି ପିଲେ। ନିୟମିତ ଘୂଟ ପିବାର ରିମାଇଣ୍ଡର ଲଗାନ୍ତୁ।",
      "କେବଳ {count} ଦିନ ପାଣି ଲକ୍ଷ୍ୟ ସମାପ୍ତ ହୋଇଛି। ଡେସ୍କରେ ବୋତଲ ରଖିବାରୁ ସାହାଯ୍ୟ ମିଳେ!",
    ],
  },

  // Calories highlights
  calories: {
    improved: [
      "You stayed within your calorie goal more often this week!",
      "Average daily calories: {avg}kcal — right on target!",
      "You had {count} days within your calorie budget. Well done!",
    ],
    improvedHi: [
      "इस हफ्ते आप अपने कैलोरी लक्ष्य के अंदर ज्यादा बार रहे!",
      "औसत दैनिक कैलोरी: {avg}kcal — बिल्कुल लक्ष्य पर!",
      "आपके {count} दिन कैलोरी बजट के अंदर रहे। बहुत बढ़िया!",
    ],
    improvedOr: [
      "ଏହି ସପ୍ତାହରେ ଆପଣ ଆପଣଙ୍କର କ୍ୟାଲୋରି ଲକ୍ଷ୍ୟର ଭିତରେ ଅଧିକ ବାର ରହିଲେ!",
      "ଔସତାନ୍ ଦୈନିକ କ୍ୟାଲୋରି: {avg}kcal — ଠିକ୍ ଲକ୍ଷ୍ୟରେ!",
      "ଆପଣଙ୍କର {count} ଦିନ କ୍ୟାଲୋରି ବଜେଟରେ ରହିଛି। ବହୁତ ଭଲ!",
    ],
    declined: [
      "Calories crept up a bit. Try logging before you eat to stay aware.",
      "Average was {avg}kcal — {change}% over goal. Small portions help!",
      "Only {count} days within budget. Pre-logging meals makes a difference.",
    ],
    declinedHi: [
      "कैलोरी थोड़ी बढ़ गई। खाने से पहले लॉग करें ताकि ध्यान रहे।",
      "औसत {avg}kcal था — लक्ष्य से {change}% ज्यादा। छोटे हिस्से मदद करते हैं!",
      "सिर्फ {count} दिन बजट के अंदर। खाने को पहले से लॉग करना फर्क डालता है।",
    ],
    declinedOr: [
      "କ୍ୟାଲୋରି କିଛି ବୃଦ୍ଧି ପାଇଲା। ଖାଇବାରୁ ପୂର୍ବରୁ ଲଗାନ୍ତୁ ଯାତେ ସତର୍କତା ରହେ।",
      "ଔସତାନ {avg}kcal ଥିଲା — ଲକ୍ଷ୍ୟରୁ {change}% ଅଧିକ। ଛୋଟ ଭାଗ ସାହାଯ୍ୟ କରେ!",
      "କେବଳ {count} ଦିନ ବଜେଟରେ। ଭୋଜନକୁ ପୂର୍ବରୁ ଲଗାନ୍ତୁ ଫରକ ପଡ଼େ।",
    ],
  },

  // Workout highlights
  workout: {
    improved: [
      "You completed {count} workouts this week — amazing consistency!",
      "Workout frequency up {change}% from last week. Keep the momentum!",
      "Total active time: {minutes} minutes. You're building a great habit!",
    ],
    improvedHi: [
      "आपने इस हफ्ते {count} वर्कआउट पूरे किए — गजब की निरंतरता!",
      "पिछले हफ्ते से वर्कआउट फ्रीक्वेंसी {change}% बढ़ी। गति बनाए रखें!",
      "कुल सक्रिय समय: {minutes} मिनट। आप एक बढ़िया आदत बना रहे हैं!",
    ],
    improvedOr: [
      "ଆପଣ ଏହି ସପ୍ତାହରେ {count} ବ୍ୟାୟାମ ସମାପ୍ତ କଲେ — ଅଦ୍ଭୁତ ନିୟମିତତା!",
      "ଗତ ସପ୍ତାହରୁ ବ୍ୟାୟାମ ଆବୃତ୍ତି {change}% ବୃଦ୍ଧି ପାଇଛି। ଗତି ରଖନ୍ତୁ!",
      "ମୋଟ ସକ୍ରିୟ ସମୟ: {minutes} ମିନିଟ। ଆପଣ ଏକ ଉତ୍କୃଷ୍ଟ ଅଭ୍ୟାସ ଗଠନ କରୁଛନ୍ତି!",
    ],
    declined: [
      "Fewer workouts this week. Even a 10-minute walk counts!",
      "Only {count} sessions. Try scheduling them like appointments.",
      "Activity dipped. A quick bodyweight circuit at home works wonders.",
    ],
    declinedHi: [
      "इस हफ्ते कम वर्कआउट। 10 मिनट की सैर भी गिनती है!",
      "सिर्फ {count} सत्र। उन्हें अपॉइंटमेंट की तरह शेड्यूल करें।",
      "गतिविधि घटी। घर पर एक क्विक बॉडीवेट सर्किट कमाल करता है।",
    ],
    declinedOr: [
      "ଏହି ସପ୍ତାହରେ କମ ବ୍ୟାୟାମ। ୧୦ ମିନିଟ ବହିଶମଧ୍ୟ ଗଣନାରେ ଆସେ!",
      "କେବଳ {count} ସତ୍ର। ସେଗୁଡ଼ିକୁ ଅପପଏଣ୍ଟମେଣ୍ଟ୍ ଭଳି ସେଡ୍ୟୁଲ୍ କରନ୍ତୁ।",
      "କାର୍ଯ୍ୟକଳାପ କମ୍ ହୋଇଛି। ଘରେ ଏକ କ୍ଵିକ୍ ବୋଡିବେଟ୍ ସର୍କୁଇଟ୍ ଅଦ୍ଭୁତ କାର୍ଯ୍ୟ କରେ।",
    ],
  },

  // Sleep highlights
  sleep: {
    improved: [
      "You slept {avg}h on average — that's solid rest!",
      "Sleep quality improved! You rated {count} nights as 'Good'.",
      "Consistent bedtime detected — your body clock thanks you!",
    ],
    improvedHi: [
      "आपने औसतन {avg}घंटे सोए — यह ठोस आराम है!",
      "नींद की गुणवत्ता सुधरी! आपने {count} रातों को 'अच्छा' रेट किया।",
      "नियमित सोने का समय मिला — आपकी बॉडी क्लॉक आपको धन्यवाद देती है!",
    ],
    improvedOr: [
      "ଆପଣ ଔସତାନ୍ {avg}ଘଣ୍ଟା ଶୋଇଲେ — ଏହା ଠିକ ବିଶ୍ରାମ!",
      "ନିଦ୍ରା ଗୁଣବତ୍ତା ଉନ୍ନତି ପାଇଛି! ଆପଣ {count} ରାତିକୁ 'ଭଲ' ରେଟ୍ କଲେ।",
      "ନିୟମିତ ଶୋଇବାର ସମୟ ମିଳିଛି — ଆପଣଙ୍କର ବଡି କ୍ଲକ୍ ଆପଣଙ୍କୁ ଧନ୍ୟବାଦ ଦେଉଛି!",
    ],
    declined: [
      "Sleep dipped a bit. Try a wind-down routine 30 min before bed.",
      "Average {avg}h — aim for 7-9h. Consistent wake time helps most.",
      "Only {count} nights rated 'Good'. Screens off earlier could help.",
    ],
    declinedHi: [
      "नींद थोड़ी कम हुई। सोने से 30 मिनट पहले विंड-डाउन रूटीन आजमाएं।",
      "औसत {avg}घंटा — 7-9 घंटे का लक्ष्य रखें। नियमित जागने का समय सबसे ज्यादा मदद करता है।",
      "सिर्फ {count} रातें 'अच्छी' रेट हुईं। पहले स्क्रीन बंद करना मदद कर सकता है।",
    ],
    declinedOr: [
      "ନିଦ୍ରା କିଛି କମ୍ ହୋଇଛି। ଶୋଇବାରୁ ୩୦ ମିନିଟ ପୂର୍ବରୁ ବିନ୍ଡ-ଡାଉନ୍ ରୁଟିନ ଚେଷ୍ଟା କରନ୍ତୁ।",
      "ଔସତାନ {avg}ଘଣ୍ଟା — ୭-୯ଘଣ୍ଟା ଲକ୍ଷ୍ୟ ରଖନ୍ତୁ। ନିୟମିତ ଉଠିବାର ସମୟ ସବୁଠାରୁ ଅଧିକ ସାହାଯ୍ୟ କରେ।",
      "କେବଳ {count} ରାତି 'ଭଲ' ରେଟ୍ ହୋଇଛି। ପୂର୍ବରୁ ସ୍କ୍ରିନ୍ ବନ୍ଦ କରିବା ସାହାଯ୍ୟ କରିପାରେ।",
    ],
  },

  // Mood highlights
  mood: {
    improved: [
      "Your average mood was {avg}/5 this week — feeling good!",
      "Mood trend is up {change}%. Small wins add up!",
      "You logged mood {count} days — awareness is the first step.",
    ],
    improvedHi: [
      "इस हफ्ते आपका औसत मूड {avg}/5 था — अच्छा महसूस हो रहा है!",
      "मूड ट्रेंड {change}% ऊपर है। छोटी जीतें जुड़ती जाती हैं!",
      "आपने {count} दिन मूड लॉग किया — जागरूकता पहला कदम है।",
    ],
    improvedOr: [
      "ଏହି ସପ୍ତାହରେ ଆପଣଙ୍କର ଔସତାନ୍ ମୂଡ୍ {avg}/5 ଥିଲା — ଭଲ ଲାଗୁଛି!",
      "ମୂଡ୍ ଟ୍ରେଣ୍ଡ {change}% ଉପରେ। ଛୋଟ ଜିତ ଯୋଡ଼ିଯାଏ!",
      "ଆପଣ {count} ଦିନ ମୂଡ୍ ଲଗାଇଲେ — ସଚେତନତା ପ୍ରଥମ ପଦକ୍ଷେପ।",
    ],
    declined: [
      "Mood dipped slightly. Remember: it's okay to have off days.",
      "Average mood {avg}/5. Try a 5-min walk or breathing exercise.",
      "Only {count} mood logs. Daily check-ins help spot patterns.",
    ],
    declinedHi: [
      "मूड थोड़ा गिरा। याद रखें: खराब दिन होना ठीक है।",
      "औसत मूड {avg}/5। 5 मिनट की सैर या सांस व्यायाम आजमाएं।",
      "सिर्फ {count} मूड लॉग। दैनिक चेक-इन पैटर्न पहचानने में मदद करते हैं।",
    ],
    declinedOr: [
      "ମୂଡ୍ କିଛି କମ୍ ହୋଇଛି। ମନରେ ରଖନ୍ତୁ: ଖରାପ ଦିନ ହେବା ଠିକ ଅଛି।",
      "ଔସତାନ୍ ମୂଡ୍ {avg}/5। ୫ ମିନିଟ ବହିଶ କିମ୍ବା ଶ୍ୱାସ ବ୍ୟାୟାମ ଚେଷ୍ଟା କରନ୍ତୁ।",
      "କେବଳ {count} ମୂଡ୍ ଲଗାଇଛି। ଦୈନିକ ଚେକ୍-ଇନ୍ ପ୍ରାଟିକର୍ଣ୍ଣ ଚିହ୍ନିତ କରିବାରେ ସାହାଯ୍ୟ କରେ।",
    ],
  },

  // Streak highlights
  streak: {
    achieved: [
      "🔥 {streak}-day streak! You're on fire!",
      "Incredible! {streak} days straight of logging.",
      "Streak alert: {streak} days! Consistency beats intensity.",
    ],
    achievedHi: [
      "🔥 {streak}-दिन की स्ट्रीक! आप आग लगा रहे हैं!",
      "अविश्वसनीय! लगातार {streak} दिन लॉगिंग।",
      "स्ट्रीक अलर्ट: {streak} दिन! निरंतरता तीव्रता को हराती है।",
    ],
    achievedOr: [
      "🔥 {streak}-ଦିନ ଷ୍ଟ୍ରିକ୍! ଆପଣ ଆଗି ଲଗାଇଛନ୍ତି!",
      "ଅବିଶ୍ୱସନୀୟ! ଲଗାତାର {streak} ଦିନ ଲଗାଇଛନ୍ତି।",
      "ଷ୍ଟ୍ରିକ୍ ଅଲର୍ଟ: {streak} ଦିନ! ନିୟମିତତା ତୀବ୍ରତାକୁ ପରାସ୍ତ କରେ।",
    ],
  },

  // Closing phrases
  closings: [
    "Keep up the great work — small steps lead to big changes!",
    "You're building healthy habits that last. Proud of you!",
    "Every log counts. Here's to another great week ahead!",
    "Progress, not perfection. You're doing better than you think!",
  ],
  closingsHi: [
    "अच्छा काम जारी रखें — छोटे कदम बड़े बदलाव लाते हैं!",
    "आप स्थायी स्वस्थ आदतें बना रहे हैं। आप पर गर्व है!",
    "हर लॉग मायने रखता है। आने वाले हफ्ते के लिए शुभकामनाएं!",
    "पूर्णता नहीं, प्रगति। आप सोचते हैं उससे बेहतर कर रहे हैं!",
  ],
  closingsOr: [
    "ଭଲ କାର୍ଯ୍ୟ ଚାଲୁ ରଖନ୍ତୁ — ଛୋଟ ପଦକ୍ଷେପ ବଡ଼ ପରିବର୍ତ୍ତନ ଆଣିଥାଏ!",
    "ଆପଣ ଚିରସ୍ଥାୟୀ ସୁସ୍ଥ ଅଭ୍ୟାସ ଗଠନ କରୁଛନ୍ତି। ଆପଣଙ୍କୁ ଗର୍ବ!",
    "ପ୍ରତି ଲଗ ଗଣନାରେ ଆସେ। ଆଗାମୀ ଭଲ ସପ୍ତାହପାଇଁ ଶୁଭକାମନା!",
    "ପୂର୍ଣ୍ଣତା ନୁହେଁ, ପ୍ରଗତି। ଆପଣ ଆପଣ ଭାବୁଥିବାରୁ ଭଲ କରୁଛନ୍ତି!",
  ],
};

// ============================================================================
// Smart Suggestion Templates
// ============================================================================

export const SMART_SUGGESTIONS: InsightSuggestion[] = [
  // Water suggestions
  {
    id: 'suggest-water-reminder',
    type: 'water',
    title: 'Set Water Reminders',
    description: 'Getting reminders every 2-3 hours can help you hit your daily water goal effortlessly.',
    actionText: 'Set up reminders',
    actionUrl: '/settings/reminders',
    priority: 'high',
  },
  {
    id: 'suggest-water-bottle',
    type: 'water',
    title: 'Keep a Water Bottle Nearby',
    description: 'Having water visible on your desk or in your bag makes you drink more without thinking.',
    actionText: 'Get a bottle',
    actionUrl: 'https://example.com/bottle',
    priority: 'medium',
  },
  {
    id: 'suggest-water-flavor',
    type: 'water',
    title: 'Add Natural Flavor',
    description: 'Try lemon, cucumber, mint, or berries in your water for variety without calories.',
    actionText: 'View recipes',
    actionUrl: '/tips/water-flavors',
    priority: 'low',
  },

  // Food suggestions
  {
    id: 'suggest-meal-prep',
    type: 'food',
    title: 'Prep Meals in Advance',
    description: 'Cooking batches on weekends saves time and helps you make healthier choices during busy weekdays.',
    actionText: 'View meal prep guide',
    actionUrl: '/tips/meal-prep',
    priority: 'high',
  },
  {
    id: 'suggest-protein',
    type: 'food',
    title: 'Add Protein to Every Meal',
    description: 'Protein keeps you full longer and supports muscle. Aim for 20-30g per meal.',
    actionText: 'See protein sources',
    actionUrl: '/food?category=protein',
    priority: 'high',
  },
  {
    id: 'suggest-veg',
    type: 'food',
    title: 'Fill Half Your Plate with Veggies',
    description: 'Vegetables add volume, fiber, and nutrients with few calories. Color variety = nutrient variety.',
    actionText: 'Browse vegetables',
    actionUrl: '/food?category=vegetables',
    priority: 'medium',
  },
  {
    id: 'suggest-mindful-eating',
    type: 'food',
    title: 'Eat Without Distractions',
    description: 'Put away your phone and TV during meals. You\'ll eat less and enjoy more.',
    actionText: 'Read more',
    actionUrl: '/tips/mindful-eating',
    priority: 'medium',
  },

  // Workout suggestions
  {
    id: 'suggest-schedule-workout',
    type: 'workout',
    title: 'Schedule Workouts Like Appointments',
    description: 'Put them in your calendar. You\'re 3x more likely to do them when they\'re scheduled.',
    actionText: 'Set workout reminders',
    actionUrl: '/settings/reminders',
    priority: 'high',
  },
  {
    id: 'suggest-walking',
    type: 'workout',
    title: 'Add a Daily Walk',
    description: 'Even 15-20 minutes after meals improves digestion, mood, and blood sugar.',
    actionText: 'Start walking plan',
    actionUrl: '/workout?plan=walking',
    priority: 'high',
  },
  {
    id: 'suggest-strength',
    type: 'workout',
    title: 'Try Strength Training 2x/Week',
    description: 'Bodyweight or dumbbells — builds muscle, boosts metabolism, protects bones.',
    actionText: 'View beginner plan',
    actionUrl: '/workout?plan=strength-beginner',
    priority: 'medium',
  },
  {
    id: 'suggest-stretch',
    type: 'workout',
    title: 'Stretch for 5 Minutes Daily',
    description: 'Improves mobility, reduces stiffness, and feels great. Morning or evening both work.',
    actionText: 'View stretches',
    actionUrl: '/workout?category=flexibility',
    priority: 'low',
  },

  // Sleep suggestions
  {
    id: 'suggest-sleep-schedule',
    type: 'sleep',
    title: 'Set Consistent Sleep/Wake Times',
    description: 'Same bedtime and wake time (even weekends) regulates your body clock for better sleep.',
    actionText: 'Set sleep reminders',
    actionUrl: '/settings/reminders',
    priority: 'high',
  },
  {
    id: 'suggest-wind-down',
    type: 'sleep',
    title: 'Create a Wind-Down Routine',
    description: '30 mins before bed: dim lights, no screens, stretch, read, or breathe. Signals sleep to your brain.',
    actionText: 'View routine ideas',
    actionUrl: '/tips/wind-down',
    priority: 'high',
  },
  {
    id: 'suggest-cool-room',
    type: 'sleep',
    title: 'Keep Bedroom Cool (18-20°C)',
    description: 'A cooler room helps you fall asleep faster and stay asleep longer.',
    actionText: 'Read more',
    actionUrl: '/tips/sleep-environment',
    priority: 'medium',
  },
  {
    id: 'suggest-caffeine-cutoff',
    type: 'sleep',
    title: 'Caffeine Cutoff at 2 PM',
    description: 'Caffeine has a 6-hour half-life. Stopping by early afternoon protects your sleep.',
    actionText: 'Read more',
    actionUrl: '/tips/caffeine',
    priority: 'medium',
  },

  // Mood suggestions
  {
    id: 'suggest-gratitude',
    type: 'mood',
    title: 'Daily Gratitude Practice',
    description: 'Write 3 things you\'re grateful for each morning. Shifts mindset in just 2 minutes.',
    actionText: 'Start now',
    actionUrl: '/mood',
    priority: 'high',
  },
  {
    id: 'suggest-breathing',
    type: 'mood',
    title: 'Box Breathing for Stress',
    description: 'Inhale 4, hold 4, exhale 4, hold 4. Repeat 4 cycles. Calms nervous system instantly.',
    actionText: 'Try guided session',
    actionUrl: '/tips/breathing',
    priority: 'high',
  },
  {
    id: 'suggest-nature',
    type: 'mood',
    title: 'Get Outside Daily',
    description: 'Natural light + movement + nature = mood booster. Even 10 minutes helps.',
    actionText: 'Go outside',
    actionUrl: '/tips/nature',
    priority: 'medium',
  },
  {
    id: 'suggest-connection',
    type: 'mood',
    title: 'Connect with Someone Daily',
    description: 'A quick call, text, or coffee with a friend/family member boosts wellbeing significantly.',
    actionText: 'Call someone',
    actionUrl: 'tel:',
    priority: 'medium',
  },

  // Medicine suggestions
  {
    id: 'suggest-med-reminder',
    type: 'medicine',
    title: 'Set Medicine Reminders',
    description: 'Never miss a dose. Set reminders 15 mins before each scheduled time.',
    actionText: 'Configure reminders',
    actionUrl: '/settings/reminders',
    priority: 'high',
  },
  {
    id: 'suggest-pill-organizer',
    type: 'medicine',
    title: 'Use a Weekly Pill Organizer',
    description: 'Pre-sorting meds prevents mistakes and shows at a glance if you took today\'s dose.',
    actionText: 'Get organizer',
    actionUrl: 'https://example.com/pill-organizer',
    priority: 'medium',
  },

  // General suggestions
  {
    id: 'suggest-tracking',
    type: 'general',
    title: 'Log Right After You Do It',
    description: 'Logging immediately (water, food, mood) is more accurate than end-of-day recall.',
    actionText: 'Quick log',
    actionUrl: '/home',
    priority: 'high',
  },
  {
    id: 'suggest-weekly-review',
    type: 'general',
    title: 'Do a Sunday Weekly Review',
    description: 'Spend 5 minutes reviewing your week. Celebrate wins, adjust for next week.',
    actionText: 'View insights',
    actionUrl: '/insights',
    priority: 'medium',
  },
];

// ============================================================================
// Helper Functions
// ============================================================================

export function getSuggestionsByType(type: InsightSuggestion['type']): InsightSuggestion[] {
  return SMART_SUGGESTIONS.filter(s => s.type === type);
}

export function getSuggestionsByPriority(priority: InsightSuggestion['priority']): InsightSuggestion[] {
  return SMART_SUGGESTIONS.filter(s => s.priority === priority);
}

export function getRandomSuggestions(count: number = 3, excludeTypes?: string[]): InsightSuggestion[] {
  let suggestions = SMART_SUGGESTIONS;
  if (excludeTypes?.length) {
    suggestions = suggestions.filter(s => !excludeTypes.includes(s.type));
  }
  const shuffled = [...suggestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getContextualSuggestions(context: {
  waterGoalMet?: boolean;
  calorieGoalMet?: boolean;
  workoutCount?: number;
  sleepHours?: number;
  moodAverage?: number;
  medicineAdherence?: number;
}): InsightSuggestion[] {
  const suggestions: InsightSuggestion[] = [];

  if (context.waterGoalMet === false) {
    suggestions.push(...getSuggestionsByType('water').slice(0, 2));
  }
  if (context.calorieGoalMet === false) {
    suggestions.push(...getSuggestionsByType('food').slice(0, 2));
  }
  if ((context.workoutCount ?? 0) < 2) {
    suggestions.push(...getSuggestionsByType('workout').slice(0, 2));
  }
  if ((context.sleepHours ?? 0) < 7) {
    suggestions.push(...getSuggestionsByType('sleep').slice(0, 2));
  }
  if ((context.moodAverage ?? 3) < 3) {
    suggestions.push(...getSuggestionsByType('mood').slice(0, 2));
  }
  if ((context.medicineAdherence ?? 1) < 0.8) {
    suggestions.push(...getSuggestionsByType('medicine').slice(0, 1));
  }

  // Always add 1 general suggestion
  suggestions.push(...getSuggestionsByType('general').slice(0, 1));

  // Deduplicate and limit
  const seen = new Set<string>();
  return suggestions
    .filter(s => {
      if (seen.has(s.id)) return false;
      seen.add(s.id);
      return true;
    })
    .slice(0, 5);
}