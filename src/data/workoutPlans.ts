/* ==========================================================================
   Workout Plans (12 plans × 4 weeks = 48 weeks of content)
   ============================================================================ */

import type { WorkoutPlan, WorkoutPlanDay, PlanExercise, Exercise } from '../types';

// ============================================================================
// Exercise Library
// ============================================================================

export const EXERCISE_LIBRARY: Exercise[] = [
  // Bodyweight Strength
  {
    id: 'pushup',
    name: 'Push-up',
    nameHi: 'पुश-अप',
    nameOr: 'ପଶଅପ୍',
    description: 'Classic chest and tricep exercise',
    category: 'strength',
    difficulty: 'moderate',
    muscleGroups: ['chest', 'triceps', 'shoulders', 'core'],
    equipment: ['none'],
    instructions: [
      'Start in plank position with hands slightly wider than shoulders',
      'Lower body until chest nearly touches floor',
      'Push back up to starting position',
      'Keep core tight and body in straight line'
    ],
    defaultSets: 3,
    defaultReps: '8-12',
    defaultRestSeconds: 60,
    caloriesPerMinute: 7,
    modifications: [
      { label: 'Knee Push-up', description: 'Perform on knees instead of toes', imageUrl: '/exercises/knee-pushup.gif' },
      { label: 'Wall Push-up', description: 'Stand facing wall, push against wall', imageUrl: '/exercises/wall-pushup.gif' },
      { label: 'Incline Push-up', description: 'Hands on elevated surface', imageUrl: '/exercises/incline-pushup.gif' }
    ]
  },
  {
    id: 'squat',
    name: 'Bodyweight Squat',
    nameHi: 'बॉडीवेट स्क्वाट',
    nameOr: 'ବୋଡିବ୍ୱେଟ ସ୍କ୍ଵାଟ୍',
    description: 'Fundamental lower body exercise',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['quadriceps', 'glutes', 'hamstrings', 'core'],
    equipment: ['none'],
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower hips back and down as if sitting in chair',
      'Keep chest up and knees tracking over toes',
      'Push through heels to return to standing'
    ],
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSeconds: 60,
    caloriesPerMinute: 6,
    modifications: [
      { label: 'Chair Squat', description: 'Sit to chair and stand up', imageUrl: '/exercises/chair-squat.gif' },
      { label: 'Wall Sit', description: 'Hold squat against wall', imageUrl: '/exercises/wall-sit.gif' }
    ]
  },
  {
    id: 'lunge',
    name: 'Forward Lunge',
    nameHi: 'फॉरवर्ड लंज',
    nameOr: 'ଫର୍ୱାର୍ଡ ଲଞ୍ଜ୍',
    description: 'Unilateral leg exercise for balance and strength',
    category: 'strength',
    difficulty: 'moderate',
    muscleGroups: ['quadriceps', 'glutes', 'hamstrings', 'core'],
    equipment: ['none'],
    instructions: [
      'Stand tall with feet hip-width apart',
      'Step forward with one leg',
      'Lower until both knees bent at 90 degrees',
      'Push back to starting position',
      'Alternate legs'
    ],
    defaultSets: 3,
    defaultReps: '10-12 each leg',
    defaultRestSeconds: 60,
    caloriesPerMinute: 6,
    modifications: [
      { label: 'Reverse Lunge', description: 'Step backward instead', imageUrl: '/exercises/reverse-lunge.gif' },
      { label: 'Stationary Lunge', description: 'Stay in split stance', imageUrl: '/exercises/stationary-lunge.gif' }
    ]
  },
  {
    id: 'plank',
    name: 'Plank',
    nameHi: 'प्लैंक',
    nameOr: 'ପ୍ଲାଙ୍କ୍',
    description: 'Core stability exercise',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['core', 'shoulders', 'glutes'],
    equipment: ['none'],
    instructions: [
      'Forearms on ground, elbows under shoulders',
      'Body in straight line from head to heels',
      'Engage core, glutes, and quads',
      'Hold position without sagging or piking'
    ],
    defaultSets: 3,
    defaultReps: '30-60s',
    defaultRestSeconds: 60,
    caloriesPerMinute: 3,
    modifications: [
      { label: 'Knee Plank', description: 'Knees on ground', imageUrl: '/exercises/knee-plank.gif' },
      { label: 'Wall Plank', description: 'Forearms on wall', imageUrl: '/exercises/wall-plank.gif' }
    ]
  },
  {
    id: 'glute-bridge',
    name: 'Glute Bridge',
    nameHi: 'ग्लूट ब्रिज',
    nameOr: 'ଗ୍ଲୁଟ୍ ବ୍ରିଜ୍',
    description: 'Glute activation and hip extension',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['glutes', 'hamstrings', 'core'],
    equipment: ['none'],
    instructions: [
      'Lie on back with knees bent, feet flat',
      'Push through heels to lift hips',
      'Squeeze glutes at top',
      'Lower with control'
    ],
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSeconds: 45,
    caloriesPerMinute: 4,
    modifications: [
      { label: 'Single Leg Bridge', description: 'One leg extended', imageUrl: '/exercises/single-leg-bridge.gif' },
      { label: 'Elevated Feet', description: 'Feet on chair/bench', imageUrl: '/exercises/elevated-bridge.gif' }
    ]
  },
  {
    id: 'superman',
    name: 'Superman',
    nameHi: 'सुपरमैन',
    nameOr: 'ସୁପରମୈନ୍',
    description: 'Lower back strengthening',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['lower-back', 'glutes', 'shoulders'],
    equipment: ['none'],
    instructions: [
      'Lie face down, arms extended forward',
      'Lift arms, chest, and legs off ground',
      'Hold briefly, squeeze glutes',
      'Lower with control'
    ],
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSeconds: 45,
    caloriesPerMinute: 3,
  },
  {
    id: 'bird-dog',
    name: 'Bird Dog',
    nameHi: 'बर्ड डॉग',
    nameOr: 'ବର୍ଡ୍ ଡଗ୍',
    description: 'Core stability and coordination',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['core', 'lower-back', 'glutes', 'shoulders'],
    equipment: ['none'],
    instructions: [
      'Start on hands and knees',
      'Extend opposite arm and leg',
      'Keep hips stable, core engaged',
      'Return and switch sides'
    ],
    defaultSets: 3,
    defaultReps: '8-10 each side',
    defaultRestSeconds: 45,
    caloriesPerMinute: 3,
  },
  {
    id: 'dead-bug',
    name: 'Dead Bug',
    nameHi: 'डेड बग',
    nameOr: 'ଡେଡ୍ ବଗ୍',
    description: 'Core stability with limb movement',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['core'],
    equipment: ['none'],
    instructions: [
      'Lie on back, arms up, legs at 90 degrees',
      'Lower opposite arm and leg toward floor',
      'Keep lower back pressed to floor',
      'Return and switch sides'
    ],
    defaultSets: 3,
    defaultReps: '8-10 each side',
    defaultRestSeconds: 45,
    caloriesPerMinute: 3,
  },
  {
    id: 'mountain-climber',
    name: 'Mountain Climber',
    nameHi: 'माउंटेन क्लाइंबर',
    nameOr: 'ମାଉଣ୍ଟେନ୍ କ୍ଲାଇମବର୍',
    description: 'Dynamic core and cardio',
    category: 'cardio',
    difficulty: 'moderate',
    muscleGroups: ['core', 'shoulders', 'hip-flexors'],
    equipment: ['none'],
    instructions: [
      'Start in plank position',
      'Drive one knee toward chest',
      'Quickly switch legs',
      'Keep core tight, hips level'
    ],
    defaultSets: 3,
    defaultReps: '30-45s',
    defaultRestSeconds: 60,
    caloriesPerMinute: 8,
    modifications: [
      { label: 'Slow Mountain Climber', description: 'Controlled tempo', imageUrl: '/exercises/slow-mountain-climber.gif' },
      { label: 'Incline Mountain Climber', description: 'Hands elevated', imageUrl: '/exercises/incline-mountain-climber.gif' }
    ]
  },
  {
    id: 'burpee',
    name: 'Burpee',
    nameHi: 'बर्पी',
    nameOr: 'ବର୍ପି',
    description: 'Full body explosive movement',
    category: 'hiit',
    difficulty: 'hard',
    muscleGroups: ['full-body'],
    equipment: ['none'],
    instructions: [
      'Stand, then squat down and place hands on floor',
      'Jump feet back to plank',
      'Optional: add push-up',
      'Jump feet forward, then jump up with arms overhead'
    ],
    defaultSets: 3,
    defaultReps: '8-10',
    defaultRestSeconds: 90,
    caloriesPerMinute: 12,
    modifications: [
      { label: 'No Push-up Burpee', description: 'Skip the push-up', imageUrl: '/exercises/no-pushup-burpee.gif' },
      { label: 'Step-back Burpee', description: 'Step feet back instead of jump', imageUrl: '/exercises/step-back-burpee.gif' },
      { label: 'No Jump Burpee', description: 'Stand up instead of jump', imageUrl: '/exercises/no-jump-burpee.gif' }
    ]
  },

  // Cardio
  {
    id: 'walking',
    name: 'Brisk Walking',
    nameHi: 'तेज चलना',
    nameOr: 'ବ୍ରିସ୍କ ବହିଶ',
    description: 'Low-impact cardiovascular exercise',
    category: 'walking',
    difficulty: 'easy',
    muscleGroups: ['legs', 'core'],
    equipment: ['none'],
    instructions: [
      'Walk at pace where you can talk but not sing',
      'Swing arms naturally',
      'Land heel-to-toe',
      'Maintain upright posture'
    ],
    defaultSets: 1,
    defaultReps: '20-45 min',
    defaultRestSeconds: 0,
    caloriesPerMinute: 4,
  },
  {
    id: 'jogging',
    name: 'Light Jogging',
    nameHi: 'हल्की जॉगिंग',
    nameOr: 'ହଲ୍କା ଜଗିଂ',
    description: 'Moderate intensity running',
    category: 'cardio',
    difficulty: 'moderate',
    muscleGroups: ['legs', 'core', 'cardiovascular'],
    equipment: ['none'],
    instructions: [
      'Run at comfortable pace',
      'Land midfoot, not heel',
      'Keep shoulders relaxed',
      'Breathe rhythmically'
    ],
    defaultSets: 1,
    defaultReps: '15-30 min',
    defaultRestSeconds: 0,
    caloriesPerMinute: 8,
  },
  {
    id: 'jumping-jacks',
    name: 'Jumping Jacks',
    nameHi: 'जंपिंग जैक्स',
    nameOr: 'ଜମ୍ପିଂ ଜ୍ୟାକ୍ସ',
    description: 'Classic cardio warmup',
    category: 'cardio',
    difficulty: 'easy',
    muscleGroups: ['full-body'],
    equipment: ['none'],
    instructions: [
      'Start feet together, arms at sides',
      'Jump feet wide while raising arms overhead',
      'Jump back to start',
      'Keep steady rhythm'
    ],
    defaultSets: 3,
    defaultReps: '45-60s',
    defaultRestSeconds: 60,
    caloriesPerMinute: 9,
    modifications: [
      { label: 'Step Jacks', description: 'Step side to side instead of jump', imageUrl: '/exercises/step-jacks.gif' }
    ]
  },
  {
    id: 'high-knees',
    name: 'High Knees',
    nameHi: 'हाई नीज़',
    nameOr: 'ହାଇ ନିଜ୍',
    description: 'Running in place with high knee drive',
    category: 'cardio',
    difficulty: 'moderate',
    muscleGroups: ['legs', 'core', 'hip-flexors'],
    equipment: ['none'],
    instructions: [
      'Run in place driving knees up',
      'Pump arms opposite to legs',
      'Land softly on balls of feet',
      'Keep core engaged'
    ],
    defaultSets: 3,
    defaultReps: '30-45s',
    defaultRestSeconds: 60,
    caloriesPerMinute: 10,
    modifications: [
      { label: 'Marching High Knees', description: 'March instead of run', imageUrl: '/exercises/marching-high-knees.gif' }
    ]
  },
  {
    id: 'butt-kickers',
    name: 'Butt Kickers',
    nameHi: 'बट किकर्स',
    nameOr: 'ବଟ୍ କିକର୍ସ୍',
    description: 'Running in place kicking heels to glutes',
    category: 'cardio',
    difficulty: 'easy',
    muscleGroups: ['hamstrings', 'glutes', 'calves'],
    equipment: ['none'],
    instructions: [
      'Run in place kicking heels toward glutes',
      'Keep knees pointing down',
      'Pump arms',
      'Stay light on feet'
    ],
    defaultSets: 3,
    defaultReps: '30-45s',
    defaultRestSeconds: 60,
    caloriesPerMinute: 8,
  },
  {
    id: 'skipping',
    name: 'Jump Rope',
    nameHi: 'रस्सी कूदना',
    nameOr: 'ରସ୍ସି କୁଦିବା',
    description: 'Coordination and cardio',
    category: 'cardio',
    difficulty: 'moderate',
    muscleGroups: ['calves', 'shoulders', 'core', 'cardiovascular'],
    equipment: ['jump-rope'],
    instructions: [
      'Hold rope handles at hip level',
      'Rotate wrists to swing rope',
      'Jump just high enough to clear rope',
      'Land softly on balls of feet'
    ],
    defaultSets: 3,
    defaultReps: '1-2 min',
    defaultRestSeconds: 60,
    caloriesPerMinute: 12,
    modifications: [
      { label: 'Invisible Jump Rope', description: 'Mimic motion without rope', imageUrl: '/exercises/invisible-jump-rope.gif' }
    ]
  },

  // Chair Exercises (Senior Friendly)
  {
    id: 'chair-squat',
    name: 'Chair Squat (Sit to Stand)',
    nameHi: 'चेयर स्क्वाट (बैठना-उठना)',
    nameOr: 'ଚେଅର ସ୍କ୍ଵାଟ୍ (ବସିବା-ଉଠିବା)',
    description: 'Functional leg strength using chair',
    category: 'chair',
    difficulty: 'easy',
    muscleGroups: ['quadriceps', 'glutes', 'core'],
    equipment: ['chair'],
    instructions: [
      'Sit on edge of sturdy chair',
      'Feet hip-width, flat on floor',
      'Lean forward slightly, stand up',
      'Slowly sit back down with control'
    ],
    defaultSets: 2,
    defaultReps: '8-12',
    defaultRestSeconds: 60,
    caloriesPerMinute: 4,
  },
  {
    id: 'chair-leg-extension',
    name: 'Seated Leg Extension',
    nameHi: 'बैठकर पैर फैलाना',
    nameOr: 'ବସି ପାଦ ବିସ୍ତାରଣ',
    description: 'Quad strengthening while seated',
    category: 'chair',
    difficulty: 'easy',
    muscleGroups: ['quadriceps'],
    equipment: ['chair'],
    instructions: [
      'Sit tall in chair, feet flat',
      'Extend one leg straight out',
      'Hold 2-3 seconds, squeeze quad',
      'Lower slowly, alternate legs'
    ],
    defaultSets: 2,
    defaultReps: '10-12 each leg',
    defaultRestSeconds: 45,
    caloriesPerMinute: 2,
  },
  {
    id: 'chair-knee-lift',
    name: 'Seated Knee Lift',
    nameHi: 'बैठकर घुटना उठाना',
    nameOr: 'ବସି ଘୁଟିନା ଉଠାଇବା',
    description: 'Hip flexor and core activation',
    category: 'chair',
    difficulty: 'easy',
    muscleGroups: ['hip-flexors', 'core'],
    equipment: ['chair'],
    instructions: [
      'Sit tall, hold chair sides for support',
      'Lift one knee toward chest',
      'Hold briefly, lower with control',
      'Alternate legs'
    ],
    defaultSets: 2,
    defaultReps: '10-12 each leg',
    defaultRestSeconds: 45,
    caloriesPerMinute: 2,
  },
  {
    id: 'chair-arm-raise',
    name: 'Seated Arm Raise',
    nameHi: 'बैठकर हाथ उठाना',
    nameOr: 'ବସି ହାତ ଉଠାଇବା',
    description: 'Shoulder mobility and strength',
    category: 'chair',
    difficulty: 'easy',
    muscleGroups: ['shoulders'],
    equipment: ['chair'],
    instructions: [
      'Sit tall, arms at sides',
      'Raise arms forward to shoulder height',
      'Lower slowly',
      'Then raise out to sides'
    ],
    defaultSets: 2,
    defaultReps: '10-12',
    defaultRestSeconds: 45,
    caloriesPerMinute: 2,
  },
  {
    id: 'chair-torso-twist',
    name: 'Seated Torso Twist',
    nameHi: 'बैठकर धड़ घुमाना',
    nameOr: 'ବସି ଧଡ଼ ଘୁରାଇବା',
    description: 'Spinal mobility and oblique activation',
    category: 'chair',
    difficulty: 'easy',
    muscleGroups: ['obliques', 'spine'],
    equipment: ['chair'],
    instructions: [
      'Sit tall, hands on shoulders or chest',
      'Rotate torso to right, keep hips forward',
      'Return center, rotate left',
      'Move slowly with control'
    ],
    defaultSets: 2,
    defaultReps: '8-10 each side',
    defaultRestSeconds: 45,
    caloriesPerMinute: 2,
  },
  {
    id: 'chair-heel-raise',
    name: 'Seated Heel Raise',
    nameHi: 'बैठकर एड़ी उठाना',
    nameOr: 'ବସି ଏଡ଼ି ଉଠାଇବା',
    description: 'Calf strengthening',
    category: 'chair',
    difficulty: 'easy',
    muscleGroups: ['calves'],
    equipment: ['chair'],
    instructions: [
      'Sit with feet flat on floor',
      'Raise heels, keeping toes down',
      'Lower heels slowly',
      'Repeat rhythmically'
    ],
    defaultSets: 2,
    defaultReps: '15-20',
    defaultRestSeconds: 45,
    caloriesPerMinute: 2,
  },
  {
    id: 'chair-marching',
    name: 'Seated Marching',
    nameHi: 'बैठकर मार्चिंग',
    nameOr: 'ବସି ମାର୍ଚିଂ',
    description: 'Low-impact cardio while seated',
    category: 'chair',
    difficulty: 'easy',
    muscleGroups: ['hip-flexors', 'core', 'cardiovascular'],
    equipment: ['chair'],
    instructions: [
      'Sit tall, feet flat',
      'Alternate lifting knees',
      'Pump arms naturally',
      'Maintain steady pace'
    ],
    defaultSets: 1,
    defaultReps: '2-3 min',
    defaultRestSeconds: 0,
    caloriesPerMinute: 3,
  },

  // Yoga / Flexibility
  {
    id: 'cat-cow',
    name: 'Cat-Cow',
    nameHi: 'कैट-काउ',
    nameOr: 'କ୍ୟାଟ୍-କାଉ',
    description: 'Spinal mobility flow',
    category: 'yoga',
    difficulty: 'easy',
    muscleGroups: ['spine', 'core'],
    equipment: ['mat'],
    instructions: [
      'Start on hands and knees',
      'Inhale: arch back, look up (Cow)',
      'Exhale: round spine, tuck chin (Cat)',
      'Flow with breath'
    ],
    defaultSets: 1,
    defaultReps: '8-10 breaths',
    defaultRestSeconds: 0,
    caloriesPerMinute: 2,
  },
  {
    id: 'child-pose',
    name: 'Child\'s Pose',
    nameHi: 'चाइल्ड पोज़',
    nameOr: 'ଚାଇଲ୍ଡ୍ ପୋଜ୍',
    description: 'Restorative stretch for back and hips',
    category: 'yoga',
    difficulty: 'easy',
    muscleGroups: ['back', 'hips', 'shoulders'],
    equipment: ['mat'],
    instructions: [
      'Kneel, sit back on heels',
      'Fold forward, forehead to mat',
      'Arms extended or by sides',
      'Breathe deeply, relax'
    ],
    defaultSets: 1,
    defaultReps: '30-60s',
    defaultRestSeconds: 0,
    caloriesPerMinute: 1,
  },
  {
    id: 'downward-dog',
    name: 'Downward Dog',
    nameHi: 'डाउनवर्ड डॉग',
    nameOr: 'ଡାଉନ୍ଵାର୍ଡ୍ ଡଗ୍',
    description: 'Full body stretch and strengthening',
    category: 'yoga',
    difficulty: 'moderate',
    muscleGroups: ['hamstrings', 'calves', 'shoulders', 'core'],
    equipment: ['mat'],
    instructions: [
      'From hands and knees, lift hips up and back',
      'Straighten legs, heels toward floor',
      'Press hands firmly, head between arms',
      'Hold and breathe'
    ],
    defaultSets: 1,
    defaultReps: '30-60s',
    defaultRestSeconds: 0,
    caloriesPerMinute: 2,
  },
  {
    id: 'warrior-2',
    name: 'Warrior 2',
    nameHi: 'वॉरियर 2',
    nameOr: 'ବର୍ଯର୍ ୨',
    description: 'Standing strength and stability pose',
    category: 'yoga',
    difficulty: 'moderate',
    muscleGroups: ['legs', 'hips', 'core', 'shoulders'],
    equipment: ['mat'],
    instructions: [
      'Wide stance, front foot forward, back foot 90°',
      'Bend front knee over ankle',
      'Arms parallel to floor, gaze over front hand',
      'Hold, then switch sides'
    ],
    defaultSets: 1,
    defaultReps: '30-45s each side',
    defaultRestSeconds: 0,
    caloriesPerMinute: 2,
  },
  {
    id: 'tree-pose',
    name: 'Tree Pose',
    nameHi: 'ट्री पोज़',
    nameOr: 'ଟ୍ରିପୋଜ୍',
    description: 'Balance and focus pose',
    category: 'yoga',
    difficulty: 'easy',
    muscleGroups: ['legs', 'core', 'balance'],
    equipment: ['mat'],
    instructions: [
      'Stand on one leg, other foot on calf or thigh',
      'Hands at heart or overhead',
      'Focus on fixed point',
      'Hold, then switch sides'
    ],
    defaultSets: 1,
    defaultReps: '30s each side',
    defaultRestSeconds: 0,
    caloriesPerMinute: 1,
  },
  {
    id: 'bridge-pose',
    name: 'Bridge Pose',
    nameHi: 'ब्रिज पोज़',
    nameOr: 'ବ୍ରିଜ୍ ପୋଜ୍',
    description: 'Backbend for spine and glutes',
    category: 'yoga',
    difficulty: 'easy',
    muscleGroups: ['glutes', 'hamstrings', 'spine', 'chest'],
    equipment: ['mat'],
    instructions: [
      'Lie on back, knees bent, feet hip-width',
      'Press feet, lift hips toward ceiling',
      'Clasp hands under back, roll shoulders under',
      'Hold and breathe'
    ],
    defaultSets: 1,
    defaultReps: '30-60s',
    defaultRestSeconds: 0,
    caloriesPerMinute: 2,
  },
  {
    id: 'cobra-pose',
    name: 'Cobra Pose',
    nameHi: 'कोबरा पोज़',
    nameOr: 'କୋବ୍ରା ପୋଜ୍',
    description: 'Gentle backbend for spine health',
    category: 'yoga',
    difficulty: 'easy',
    muscleGroups: ['spine', 'chest', 'shoulders'],
    equipment: ['mat'],
    instructions: [
      'Lie face down, hands under shoulders',
      'Press into hands, lift chest',
      'Keep elbows bent, shoulders down',
      'Hold and breathe'
    ],
    defaultSets: 1,
    defaultReps: '20-30s',
    defaultRestSeconds: 0,
    caloriesPerMinute: 1,
  },

  // Dumbbell Exercises
  {
    id: 'dumbbell-goblet-squat',
    name: 'Goblet Squat',
    nameHi: 'गोबलेट स्क्वाट',
    nameOr: 'ଗୋବଲେଟ୍ ସ୍କ୍ଵାଟ୍',
    description: 'Squat holding weight at chest',
    category: 'strength',
    difficulty: 'moderate',
    muscleGroups: ['quadriceps', 'glutes', 'core', 'upper-back'],
    equipment: ['dumbbell'],
    instructions: [
      'Hold dumbbell vertically at chest',
      'Feet shoulder-width, toes slightly out',
      'Squat down, elbows inside knees',
      'Drive through heels to stand'
    ],
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSeconds: 90,
    caloriesPerMinute: 6,
  },
  {
    id: 'dumbbell-rdl',
    name: 'Romanian Deadlift',
    nameHi: 'रोमानियन डेडलिफ्ट',
    nameOr: 'ରୋମେନିଆନ୍ ଡେଡଲିଫ୍ଟ୍',
    description: 'Hamstring and glute hinge pattern',
    category: 'strength',
    difficulty: 'moderate',
    muscleGroups: ['hamstrings', 'glutes', 'lower-back'],
    equipment: ['dumbbell'],
    instructions: [
      'Hold dumbbells in front of thighs',
      'Hinge at hips, slight knee bend',
      'Lower until stretch in hamstrings',
      'Squeeze glutes to return'
    ],
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSeconds: 90,
    caloriesPerMinute: 5,
  },
  {
    id: 'dumbbell-row',
    name: 'Single Arm Dumbbell Row',
    nameHi: 'सिंगल आर्म डम्बल रो',
    nameOr: 'ସିଂଗଲ ଆର୍ମ୍ ଡମ୍ବଲ୍ ରୋ',
    description: 'Upper back unilateral pull',
    category: 'strength',
    difficulty: 'moderate',
    muscleGroups: ['lats', 'rhomboids', 'rear-delts', 'biceps'],
    equipment: ['dumbbell'],
    instructions: [
      'One knee and hand on bench',
      'Row dumbbell to hip',
      'Keep elbow close to body',
      'Lower with control'
    ],
    defaultSets: 3,
    defaultReps: '10-12 each arm',
    defaultRestSeconds: 60,
    caloriesPerMinute: 5,
  },
  {
    id: 'dumbbell-chest-press',
    name: 'Dumbbell Floor Press',
    nameHi: 'डम्बल फ्लोर प्रेस',
    nameOr: 'ଡମ୍ବଲ୍ ଫ୍ଲୋର୍ ପ୍ରେସ୍',
    description: 'Chest press lying on floor',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    equipment: ['dumbbell'],
    instructions: [
      'Lie on floor, knees bent, feet flat',
      'Press dumbbells up over chest',
      'Lower until upper arms touch floor',
      'Press back up'
    ],
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSeconds: 90,
    caloriesPerMinute: 5,
  },
  {
    id: 'dumbbell-shoulder-press',
    name: 'Standing Shoulder Press',
    nameHi: 'खड़े होकर शोल्डर प्रेस',
    nameOr: 'ସ୍ଟାନ୍ଡିଂ ଶୋଲ୍ଡର୍ ପ୍ରେସ୍',
    description: 'Overhead pressing strength',
    category: 'strength',
    difficulty: 'moderate',
    muscleGroups: ['shoulders', 'triceps', 'core'],
    equipment: ['dumbbell'],
    instructions: [
      'Stand, dumbbells at shoulders',
      'Press overhead until arms straight',
      'Lower to shoulders with control',
      'Keep core tight, don\'t arch back'
    ],
    defaultSets: 3,
    defaultReps: '8-10',
    defaultRestSeconds: 90,
    caloriesPerMinute: 5,
  },
  {
    id: 'dumbbell-lateral-raise',
    name: 'Lateral Raise',
    nameHi: 'लैटरल रेज़',
    nameOr: 'ଲେଟେରାଲ୍ ରେଜ୍',
    description: 'Side delt isolation',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['side-delts'],
    equipment: ['dumbbell'],
    instructions: [
      'Stand, dumbbells at sides',
      'Raise arms out to shoulder height',
      'Slight bend in elbows',
      'Lower slowly'
    ],
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSeconds: 60,
    caloriesPerMinute: 3,
  },
  {
    id: 'dumbbell-bicep-curl',
    name: 'Bicep Curl',
    nameHi: 'बाइसेप कर्ल',
    nameOr: 'ବାଇସେପ୍ କର୍ଲ୍',
    description: 'Bicep isolation',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['biceps'],
    equipment: ['dumbbell'],
    instructions: [
      'Stand, dumbbells at sides, palms forward',
      'Curl weights to shoulders',
      'Keep elbows pinned to sides',
      'Lower slowly'
    ],
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSeconds: 60,
    caloriesPerMinute: 3,
  },
  {
    id: 'dumbbell-tricep-extension',
    name: 'Overhead Tricep Extension',
    nameHi: 'ओवरहेड ट्राइसेप एक्सटेंशन',
    nameOr: 'ଅଭରହେଡ୍ ଟ୍ରାଇସେପ୍ ଏକ୍ସଟେନ୍ସନ୍',
    description: 'Tricep isolation overhead',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['triceps'],
    equipment: ['dumbbell'],
    instructions: [
      'Hold one dumbbell overhead with both hands',
      'Lower behind head by bending elbows',
      'Extend arms back up',
      'Keep upper arms stationary'
    ],
    defaultSets: 3,
    defaultReps: '10-12',
    defaultRestSeconds: 60,
    caloriesPerMinute: 3,
  },

  // Resistance Band
  {
    id: 'band-pull-apart',
    name: 'Band Pull Apart',
    nameHi: 'बैंड पुल अपार्ट',
    nameOr: 'ବ୍ୟାଣ୍ଡ୍ ପୁଲ୍ ଅପାର୍ଟ',
    description: 'Rear delt and posture exercise',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['rear-delts', 'rhomboids', 'upper-back'],
    equipment: ['resistance-band'],
    instructions: [
      'Hold band at shoulder width, arms straight',
      'Pull band apart, squeezing shoulder blades',
      'Bring to chest, slowly return',
      'Keep shoulders down'
    ],
    defaultSets: 3,
    defaultReps: '15-20',
    defaultRestSeconds: 45,
    caloriesPerMinute: 3,
  },
  {
    id: 'band-row',
    name: 'Band Row',
    nameHi: 'बैंड रो',
    nameOr: 'ବ୍ୟାଣ୍ଡ୍ ରୋ',
    description: 'Horizontal pull with band',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['lats', 'rhomboids', 'biceps'],
    equipment: ['resistance-band'],
    instructions: [
      'Anchor band at chest height',
      'Pull elbows back, squeeze shoulder blades',
      'Return with control',
      'Keep core engaged'
    ],
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSeconds: 60,
    caloriesPerMinute: 4,
  },
  {
    id: 'band-chest-press',
    name: 'Band Chest Press',
    nameHi: 'बैंड चेस्ट प्रेस',
    nameOr: 'ବ୍ୟାଣ୍ଡ୍ ଚେଷ୍ଟ୍ ପ୍ରେସ୍',
    description: 'Chest press with band resistance',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['chest', 'triceps', 'shoulders'],
    equipment: ['resistance-band'],
    instructions: [
      'Anchor band behind at chest height',
      'Press forward, hands together',
      'Return slowly',
      'Keep shoulders down'
    ],
    defaultSets: 3,
    defaultReps: '12-15',
    defaultRestSeconds: 60,
    caloriesPerMinute: 4,
  },
  {
    id: 'band-glute-bridge',
    name: 'Banded Glute Bridge',
    nameHi: 'बैंडेड ग्लूट ब्रिज',
    nameOr: 'ବ୍ୟାଣ୍ଡେଡ୍ ଗ୍ଲୁଟ୍ ବ୍ରିଜ୍',
    description: 'Glute bridge with band resistance',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['glutes', 'hamstrings'],
    equipment: ['resistance-band'],
    instructions: [
      'Place band above knees',
      'Lie on back, knees bent, feet flat',
      'Bridge up, press knees out against band',
      'Lower with control'
    ],
    defaultSets: 3,
    defaultReps: '15-20',
    defaultRestSeconds: 45,
    caloriesPerMinute: 4,
  },
  {
    id: 'band-clamshell',
    name: 'Banded Clamshell',
    nameHi: 'बैंडेड क्लैमशेल',
    nameOr: 'ବ୍ୟାଣ୍ଡେଡ୍ କ୍ଲାମସ୍ହେଲ୍',
    description: 'Hip abductor strengthening',
    category: 'strength',
    difficulty: 'easy',
    muscleGroups: ['glute-medius', 'hip-abductors'],
    equipment: ['resistance-band'],
    instructions: [
      'Band above knees, lie on side',
      'Knees bent 90°, feet together',
      'Lift top knee against band',
      'Lower slowly'
    ],
    defaultSets: 3,
    defaultReps: '15-20 each side',
    defaultRestSeconds: 45,
    caloriesPerMinute: 3,
  },
  {
    id: 'band-pallof-press',
    name: 'Pallof Press',
    nameHi: 'पैलोफ प्रेस',
    nameOr: 'ପାଲୋଫ୍ ପ୍ରେସ୍',
    description: 'Anti-rotation core exercise',
    category: 'strength',
    difficulty: 'moderate',
    muscleGroups: ['core', 'obliques', 'shoulders'],
    equipment: ['resistance-band'],
    instructions: [
      'Anchor band at chest height, stand sideways',
      'Hold band at chest, step out for tension',
      'Press straight out, resist rotation',
      'Hold 2-3s, return, switch sides'
    ],
    defaultSets: 3,
    defaultReps: '8-10 each side',
    defaultRestSeconds: 60,
    caloriesPerMinute: 3,
  },
];

// ============================================================================
// Helper: Create Plan Exercise
// ============================================================================

const pe = (exerciseId: string, order: number, sets: number, reps: number | string, restSeconds: number, notes?: string): PlanExercise => ({
  exerciseId,
  order,
  sets,
  reps,
  restSeconds,
  notes,
});

// ============================================================================
// WORKOUT PLANS
// ============================================================================

export const WORKOUT_PLANS: WorkoutPlan[] = [
  // ----------------------------------------------------------------
  // WEIGHT LOSS PLANS
  // ----------------------------------------------------------------
  {
    id: 'wl-beginner',
    name: 'Weight Loss Beginner',
    nameHi: 'वजन घटाना - शुरुआती',
    nameOr: 'ଭାର କମାନ୍ତୁ - ଆରମ୍ଭିକ',
    description: 'Gentle introduction to fat loss with bodyweight and walking',
    goal: 'weight-loss',
    level: 'beginner',
    durationWeeks: 4,
    daysPerWeek: 3,
    estimatedDurationMinutes: 30,
    equipmentNeeded: ['none'],
    tags: ['fat-loss', 'bodyweight', 'low-impact', 'beginner-friendly'],
    days: [
      // Week 1 - Day 1
      { id: 'wl-b-w1-d1', day: 1, name: 'Full Body A', isRestDay: false, exercises: [
        pe('marching-place', 1, 2, '2 min', 60, 'Warmup'),
        pe('squat', 2, 2, '10-12', 60),
        pe('incline-pushup', 3, 2, '8-10', 60),
        pe('glute-bridge', 4, 2, '12-15', 45),
        pe('bird-dog', 5, 2, '8 each side', 45),
        pe('walking', 6, 1, '15 min', 0, 'Cool down walk'),
      ], notes: 'Focus on form over speed' },
      // Week 1 - Day 2
      { id: 'wl-b-w1-d2', day: 2, name: 'Rest/Walk', isRestDay: false, exercises: [
        pe('walking', 1, 1, '25 min', 0, 'Brisk pace'),
      ], notes: 'Active recovery' },
      // Week 1 - Day 3
      { id: 'wl-b-w1-d3', day: 3, name: 'Full Body B', isRestDay: false, exercises: [
        pe('marching-place', 1, 2, '2 min', 60, 'Warmup'),
        pe('chair-squat', 2, 2, '10-12', 60),
        pe('wall-pushup', 3, 2, '10-12', 60),
        pe('dead-bug', 4, 2, '8 each side', 45),
        pe('side-lying-leg-lift', 5, 2, '12 each side', 45),
        pe('walking', 6, 1, '15 min', 0),
      ], notes: '' },
      // Week 1 - Day 4,5,6,7
      { id: 'wl-b-w1-d4', day: 4, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'wl-b-w1-d5', day: 5, name: 'Rest/Walk', isRestDay: false, exercises: [pe('walking', 1, 1, '30 min', 0)] },
      { id: 'wl-b-w1-d6', day: 6, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'wl-b-w1-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },
  {
    id: 'wl-intermediate',
    name: 'Weight Loss Intermediate',
    nameHi: 'वजन घटाना - मध्यम',
    nameOr: 'ଭାର କମାନ୍ତୁ - ମଧ୍ୟମ',
    description: 'HIIT and strength circuits for accelerated fat loss',
    goal: 'weight-loss',
    level: 'intermediate',
    durationWeeks: 4,
    daysPerWeek: 4,
    estimatedDurationMinutes: 35,
    equipmentNeeded: ['none', 'dumbbell', 'resistance-band'],
    tags: ['fat-loss', 'hiit', 'strength', 'metabolic'],
    days: [
      // Day 1: HIIT Cardio
      { id: 'wl-i-d1', day: 1, name: 'HIIT Cardio', isRestDay: false, exercises: [
        pe('marching-place', 1, 1, '3 min', 30, 'Warmup'),
        pe('jumping-jacks', 2, 4, '30s', 30),
        pe('mountain-climber', 3, 4, '30s', 30),
        pe('high-knees', 4, 4, '30s', 30),
        pe('bodyweight-squat', 5, 4, '15', 30),
        pe('walking', 6, 1, '5 min', 0, 'Cool down'),
      ], notes: '40s work / 20s rest intervals' },
      // Day 2: Lower Strength
      { id: 'wl-i-d2', day: 2, name: 'Lower Body Strength', isRestDay: false, exercises: [
        pe('glute-bridge', 1, 3, '15', 60),
        pe('goblet-squat', 2, 3, '12', 90),
        pe('reverse-lunge', 3, 3, '10 each', 60),
        pe('band-glute-bridge', 4, 3, '15', 45),
        pe('calf-raise', 5, 3, '20', 45),
      ], notes: '' },
      // Day 3: Active Recovery
      { id: 'wl-i-d3', day: 3, name: 'Active Recovery', isRestDay: false, exercises: [
        pe('walking', 1, 1, '35 min', 0),
        pe('cat-cow', 2, 1, '10 breaths', 0),
        pe('child-pose', 3, 1, '60s', 0),
      ], notes: '' },
      // Day 4: Upper + Core
      { id: 'wl-i-d4', day: 4, name: 'Upper Body + Core', isRestDay: false, exercises: [
        pe('band-pull-apart', 1, 3, '20', 45),
        pe('incline-pushup', 2, 3, '10-12', 60),
        pe('band-row', 3, 3, '12-15', 60),
        pe('plank', 4, 3, '30-45s', 60),
        pe('dead-bug', 5, 3, '10 each', 45),
        pe('side-plank', 6, 2, '20s each', 45),
      ], notes: '' },
      // Day 5: HIIT
      { id: 'wl-i-d5', day: 5, name: 'HIIT Cardio', isRestDay: false, exercises: [
        pe('marching-place', 1, 1, '3 min', 30),
        pe('burpee', 2, 4, '8', 60),
        pe('mountain-climber', 3, 4, '30s', 30),
        pe('jumping-jacks', 4, 4, '30s', 30),
        pe('walking', 5, 1, '5 min', 0),
      ], notes: '' },
      // Day 6: Full Body Strength
      { id: 'wl-i-d6', day: 6, name: 'Full Body Strength', isRestDay: false, exercises: [
        pe('squat', 1, 3, '12', 60),
        pe('pushup', 2, 3, '8-10', 60),
        pe('rdl', 3, 3, '10', 90),
        pe('dumbbell-row', 4, 3, '10 each', 60),
        pe('plank', 5, 3, '45s', 60),
      ], notes: '' },
      // Day 7: Rest
      { id: 'wl-i-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },
  {
    id: 'wl-advanced',
    name: 'Weight Loss Advanced',
    nameHi: 'वजन घटाना - एडवांस्ड',
    nameOr: 'ଭାର କମାନ୍ତୁ - ଏଡଭାନ୍ସ୍ଡ',
    description: 'High intensity metabolic conditioning for maximum calorie burn',
    goal: 'weight-loss',
    level: 'advanced',
    durationWeeks: 4,
    daysPerWeek: 5,
    estimatedDurationMinutes: 45,
    equipmentNeeded: ['dumbbell', 'resistance-band', 'jump-rope'],
    tags: ['fat-loss', 'hiit', 'metabolic', 'advanced', 'high-intensity'],
    days: [
      { id: 'wl-a-d1', day: 1, name: 'Metabolic Conditioning', isRestDay: false, exercises: [
        pe('jump-rope', 1, 1, '3 min', 30),
        pe('burpee', 2, 5, '10', 60),
        pe('kettlebell-swing', 3, 5, '15', 60),
        pe('box-jump', 4, 5, '8', 60),
        pe('walking', 5, 1, '5 min', 0),
      ], notes: 'AMRAP style - as many rounds as possible in 20 min' },
      { id: 'wl-a-d2', day: 2, name: 'Heavy Lower', isRestDay: false, exercises: [
        pe('goblet-squat', 1, 4, '8-10', 120),
        pe('rdl', 2, 4, '8-10', 120),
        pe('bulgarian-split-squat', 3, 3, '10 each', 90),
        pe('hip-thrust', 4, 4, '12', 90),
        pe('calf-raise', 5, 4, '15', 60),
      ], notes: '' },
      { id: 'wl-a-d3', day: 3, name: 'HIIT Cardio', isRestDay: false, exercises: [
        pe('sprint', 1, 10, '30s', 90),
        pe('walking', 2, 1, '10 min', 0),
      ], notes: '' },
      { id: 'wl-a-d4', day: 4, name: 'Heavy Upper', isRestDay: false, exercises: [
        pe('dumbbell-bench-press', 1, 4, '8-10', 120),
        pe('pullup', 2, 4, '6-8', 120),
        pe('overhead-press', 3, 3, '8-10', 90),
        pe('dumbbell-row', 4, 3, '10-12', 90),
        pe('face-pull', 5, 3, '15', 60),
      ], notes: '' },
      { id: 'wl-a-d5', day: 5, name: 'Full Body Metabolic', isRestDay: false, exercises: [
        pe('thruster', 1, 4, '10', 90),
        pe('renegade-row', 2, 4, '8 each', 90),
        pe('man-maker', 3, 4, '6', 120),
        pe('plank', 4, 3, '60s', 60),
      ], notes: '' },
      { id: 'wl-a-d6', day: 6, name: 'Active Recovery', isRestDay: false, exercises: [
        pe('walking', 1, 1, '45 min', 0),
        pe('yoga-flow', 2, 1, '20 min', 0),
      ], notes: '' },
      { id: 'wl-a-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },

  // ----------------------------------------------------------------
  // MUSCLE GAIN PLANS
  // ----------------------------------------------------------------
  {
    id: 'mg-beginner',
    name: 'Muscle Gain Beginner',
    nameHi: 'मांसपेशी बढ़ाना - शुरुआती',
    nameOr: 'ମାଂସପେଶୀ ବୃଦ୍ଧି - ଆରମ୍ଭିକ',
    description: 'Foundational hypertrophy program with full body 3x/week',
    goal: 'muscle-gain',
    level: 'beginner',
    durationWeeks: 4,
    daysPerWeek: 3,
    estimatedDurationMinutes: 45,
    equipmentNeeded: ['dumbbell', 'resistance-band'],
    tags: ['hypertrophy', 'full-body', 'progressive-overload', 'beginner'],
    days: [
      { id: 'mg-b-d1', day: 1, name: 'Full Body A', isRestDay: false, exercises: [
        pe('goblet-squat', 1, 3, '10-12', 120),
        pe('dumbbell-chest-press', 2, 3, '10-12', 120),
        pe('dumbbell-row', 3, 3, '10-12', 90),
        pe('dumbbell-shoulder-press', 4, 3, '10-12', 90),
        pe('dumbbell-bicep-curl', 5, 3, '12-15', 60),
        pe('dumbbell-tricep-extension', 6, 3, '12-15', 60),
        pe('plank', 7, 3, '30-45s', 60),
      ], notes: 'Rest 2-3 min between sets for main lifts' },
      { id: 'mg-b-d2', day: 2, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mg-b-d3', day: 3, name: 'Full Body B', isRestDay: false, exercises: [
        pe('rdl', 1, 3, '10-12', 120),
        pe('dumbbell-lunge', 2, 3, '10-12 each', 90),
        pe('band-chest-press', 3, 3, '12-15', 90),
        pe('band-row', 4, 3, '12-15', 60),
        pe('dumbbell-lateral-raise', 5, 3, '12-15', 60),
        pe('glute-bridge', 6, 3, '15', 60),
        pe('bird-dog', 7, 3, '10 each', 45),
      ], notes: '' },
      { id: 'mg-b-d4', day: 4, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mg-b-d5', day: 5, name: 'Full Body C', isRestDay: false, exercises: [
        pe('dumbbell-squat', 1, 3, '10-12', 120),
        pe('dumbbell-floor-press', 2, 3, '10-12', 120),
        pe('dumbbell-single-arm-row', 3, 3, '10-12', 90),
        pe('dumbbell-arnold-press', 4, 3, '10-12', 90),
        pe('hammer-curl', 5, 3, '12-15', 60),
        pe('tricep-kickback', 6, 3, '12-15', 60),
        pe('dead-bug', 7, 3, '10 each', 45),
      ], notes: '' },
      { id: 'mg-b-d6', day: 6, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mg-b-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },
  {
    id: 'mg-intermediate',
    name: 'Muscle Gain Intermediate',
    nameHi: 'मांसपेशी बढ़ाना - मध्यम',
    nameOr: 'ମାଂସପେଶୀ ବୃଦ୍ଧି - ମଧ୍ୟମ',
    description: 'Upper/Lower split 4x/week for hypertrophy',
    goal: 'muscle-gain',
    level: 'intermediate',
    durationWeeks: 4,
    daysPerWeek: 4,
    estimatedDurationMinutes: 60,
    equipmentNeeded: ['dumbbell', 'resistance-band', 'pullup-bar'],
    tags: ['hypertrophy', 'upper-lower', 'progressive-overload'],
    days: [
      { id: 'mg-i-d1', day: 1, name: 'Upper A', isRestDay: false, exercises: [
        pe('dumbbell-bench-press', 1, 4, '8-10', 120),
        pe('pullup', 2, 4, '6-10', 120),
        pe('dumbbell-incline-press', 3, 3, '10-12', 90),
        pe('dumbbell-row', 4, 3, '10-12', 90),
        pe('dumbbell-shoulder-press', 5, 3, '10-12', 90),
        pe('face-pull', 6, 3, '15-20', 60),
        pe('dumbbell-bicep-curl', 7, 3, '10-12', 60),
        pe('dumbbell-tricep-extension', 8, 3, '10-12', 60),
      ], notes: '' },
      { id: 'mg-i-d2', day: 2, name: 'Lower A', isRestDay: false, exercises: [
        pe('goblet-squat', 1, 4, '8-10', 120),
        pe('rdl', 2, 4, '8-10', 120),
        pe('bulgarian-split-squat', 3, 3, '10-12', 90),
        pe('hip-thrust', 4, 3, '12-15', 90),
        pe('leg-curl', 5, 3, '12-15', 60),
        pe('calf-raise', 6, 4, '15-20', 60),
        pe('hanging-knee-raise', 7, 3, '10-15', 60),
      ], notes: '' },
      { id: 'mg-i-d3', day: 3, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mg-i-d4', day: 4, name: 'Upper B', isRestDay: false, exercises: [
        pe('dumbbell-floor-press', 1, 4, '8-10', 120),
        pe('chinup', 2, 4, '6-10', 120),
        pe('dumbbell-fly', 3, 3, '12-15', 90),
        pe('dumbbell-single-arm-row', 4, 3, '10-12', 90),
        pe('dumbbell-lateral-raise', 5, 3, '12-15', 60),
        pe('band-pull-apart', 6, 3, '20', 60),
        pe('hammer-curl', 7, 3, '10-12', 60),
        pe('tricep-dip', 8, 3, '10-12', 60),
      ], notes: '' },
      { id: 'mg-i-d5', day: 5, name: 'Lower B', isRestDay: false, exercises: [
        pe('dumbbell-squat', 1, 4, '8-10', 120),
        pe('dumbbell-rdl', 2, 4, '8-10', 120),
        pe('reverse-lunge', 3, 3, '10-12', 90),
        pe('glute-bridge', 4, 3, '15-20', 90),
        pe('step-up', 5, 3, '10-12', 60),
        pe('calf-raise', 6, 4, '15-20', 60),
        pe('plank', 7, 3, '45-60s', 60),
      ], notes: '' },
      { id: 'mg-i-d6', day: 6, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mg-i-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },

  // ----------------------------------------------------------------
  // STAY ACTIVE PLANS
  // ----------------------------------------------------------------
  {
    id: 'sa-beginner',
    name: 'Stay Active Beginner',
    nameHi: 'सक्रिय रहें - शुरुआती',
    nameOr: 'ସକ୍ରିୟ ରହନ୍ତୁ - ଆରମ୍ଭିକ',
    description: 'Simple daily movement routine for general health',
    goal: 'stay-active',
    level: 'beginner',
    durationWeeks: 4,
    daysPerWeek: 5,
    estimatedDurationMinutes: 20,
    equipmentNeeded: ['none'],
    tags: ['general-health', 'daily-habit', 'low-time-commitment', 'beginner'],
    days: [
      { id: 'sa-b-d1', day: 1, name: 'Morning Mobility', isRestDay: false, exercises: [
        pe('cat-cow', 1, 1, '10 breaths', 0),
        pe('child-pose', 2, 1, '30s', 0),
        pe('thread-needle', 3, 1, '5 each', 0),
        pe('hip-circle', 4, 1, '10 each', 0),
        pe('arm-circle', 5, 1, '10 each', 0),
        pe('neck-roll', 6, 1, '5 each', 0),
      ], notes: 'Do first thing in morning' },
      { id: 'sa-b-d2', day: 2, name: 'Walk + Core', isRestDay: false, exercises: [
        pe('walking', 1, 1, '20 min', 0),
        pe('plank', 2, 2, '20-30s', 45),
        pe('bird-dog', 3, 2, '8 each', 45),
        pe('glute-bridge', 4, 2, '12', 45),
      ], notes: '' },
      { id: 'sa-b-d3', day: 3, name: 'Bodyweight Strength', isRestDay: false, exercises: [
        pe('squat', 1, 2, '12', 60),
        pe('incline-pushup', 2, 2, '10', 60),
        pe('glute-bridge', 3, 2, '15', 45),
        pe('side-lying-leg-lift', 4, 2, '12 each', 45),
        pe('superman', 5, 2, '10', 45),
      ], notes: '' },
      { id: 'sa-b-d4', day: 4, name: 'Walk + Stretch', isRestDay: false, exercises: [
        pe('walking', 1, 1, '25 min', 0),
        pe('hamstring-stretch', 2, 1, '30s each', 0),
        pe('quad-stretch', 3, 1, '30s each', 0),
        pe('chest-stretch', 4, 1, '30s', 0),
        pe('child-pose', 5, 1, '60s', 0),
      ], notes: '' },
      { id: 'sa-b-d5', day: 5, name: 'Core + Balance', isRestDay: false, exercises: [
        pe('dead-bug', 1, 2, '10 each', 45),
        pe('bird-dog', 2, 2, '8 each', 45),
        pe('side-plank', 3, 2, '15s each', 45),
        pe('tree-pose', 4, 1, '30s each', 0),
        pe('single-leg-stand', 5, 1, '30s each', 0),
      ], notes: '' },
      { id: 'sa-b-d6', day: 6, name: 'Active Choice', isRestDay: false, exercises: [
        pe('walking', 1, 1, '30 min', 0, 'Or bike, swim, dance, etc.'),
      ], notes: 'Pick any activity you enjoy' },
      { id: 'sa-b-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },

  // ----------------------------------------------------------------
  // SENIOR GENTLE PLANS
  // ----------------------------------------------------------------
  {
    id: 'sg-beginner',
    name: 'Senior Gentle Beginner',
    nameHi: 'वरिष्ठ कोमल - शुरुआती',
    nameOr: 'ବୃଦ୍ଧ ମୃଦୁ - ଆରମ୍ଭିକ',
    description: 'Chair-based exercises for mobility, strength and balance',
    goal: 'senior-gentle',
    level: 'beginner',
    durationWeeks: 4,
    daysPerWeek: 5,
    estimatedDurationMinutes: 20,
    equipmentNeeded: ['chair'],
    tags: ['senior', 'chair-based', 'low-impact', 'fall-prevention', 'mobility'],
    days: [
      { id: 'sg-b-d1', day: 1, name: 'Seated Mobility', isRestDay: false, exercises: [
        pe('chair-neck-stretch', 1, 1, '5 each side', 0),
        pe('chair-shoulder-roll', 2, 1, '10 each', 0),
        pe('chair-wrist-stretch', 3, 1, '5 each', 0),
        pe('chair-ankle-circle', 4, 1, '10 each', 0),
        pe('chair-seated-cat-cow', 5, 1, '8 breaths', 0),
        pe('chair-torso-twist', 6, 1, '8 each side', 0),
      ], notes: 'Use sturdy chair with back support' },
      { id: 'sg-b-d2', day: 2, name: 'Leg Strength', isRestDay: false, exercises: [
        pe('chair-squat', 1, 2, '8-10', 60),
        pe('chair-leg-extension', 2, 2, '10 each', 45),
        pe('chair-heel-raise', 3, 2, '15', 45),
        pe('chair-knee-lift', 4, 2, '10 each', 45),
        pe('chair-seated-march', 5, 1, '2 min', 0),
      ], notes: 'Hold chair for balance if needed' },
      { id: 'sg-b-d3', day: 3, name: 'Upper Body', isRestDay: false, exercises: [
        pe('chair-arm-raise', 1, 2, '10', 45),
        pe('chair-shoulder-press', 2, 2, '10', 45),
        pe('chair-chest-squeeze', 3, 2, '10', 45),
        pe('chair-bicep-curl', 4, 2, '10', 45),
        pe('chair-wrist-curl', 5, 2, '10', 45),
      ], notes: 'Use water bottles as light weights' },
      { id: 'sg-b-d4', day: 4, name: 'Balance & Walk', isRestDay: false, exercises: [
        pe('chair-stand-sit', 1, 2, '5', 60, 'Practice stand without hands'),
        pe('chair-heel-toe-walk', 2, 1, '10 steps', 0, 'Hold wall if needed'),
        pe('chair-single-leg-stand', 3, 1, '10s each', 0, 'Hold chair'),
        pe('walking', 4, 1, '10 min', 0, 'Indoors or outdoors'),
      ], notes: 'Safety first - have support nearby' },
      { id: 'sg-b-d5', day: 5, name: 'Full Body Flow', isRestDay: false, exercises: [
        pe('chair-sun-salutation', 1, 1, '3 rounds', 0),
        pe('chair-squat', 2, 1, '8', 60),
        pe('chair-arm-raise', 3, 1, '10', 45),
        pe('chair-leg-extension', 4, 1, '10 each', 45),
        pe('chair-breathing', 5, 1, '5 breaths', 0),
      ], notes: '' },
      { id: 'sg-b-d6', day: 6, name: 'Walk & Stretch', isRestDay: false, exercises: [
        pe('walking', 1, 1, '15 min', 0),
        pe('chair-hamstring-stretch', 2, 1, '30s each', 0),
        pe('chair-chest-opener', 3, 1, '30s', 0),
      ], notes: '' },
      { id: 'sg-b-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },

  // ----------------------------------------------------------------
  // MAINTAIN WEIGHT PLANS
  // ----------------------------------------------------------------
  {
    id: 'mw-beginner',
    name: 'Maintain Weight Beginner',
    nameHi: 'वजन बनाए रखें - शुरुआती',
    nameOr: 'ଭାର ରଖନ୍ତୁ - ଆରମ୍ଭିକ',
    description: 'Balanced routine to maintain current fitness level',
    goal: 'maintain',
    level: 'beginner',
    durationWeeks: 4,
    daysPerWeek: 3,
    estimatedDurationMinutes: 30,
    equipmentNeeded: ['none'],
    tags: ['maintenance', 'balanced', 'sustainable'],
    days: [
      { id: 'mw-b-d1', day: 1, name: 'Full Body', isRestDay: false, exercises: [
        pe('walking', 1, 1, '5 min', 30, 'Warmup'),
        pe('squat', 2, 2, '12', 60),
        pe('pushup', 3, 2, '8-10', 60),
        pe('glute-bridge', 4, 2, '15', 45),
        pe('plank', 5, 2, '30s', 45),
        pe('bird-dog', 6, 2, '8 each', 45),
        pe('walking', 7, 1, '10 min', 0),
      ], notes: '' },
      { id: 'mw-b-d2', day: 2, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mw-b-d3', day: 3, name: 'Cardio + Core', isRestDay: false, exercises: [
        pe('walking', 1, 1, '25 min', 0),
        pe('dead-bug', 2, 2, '10 each', 45),
        pe('side-plank', 3, 2, '20s each', 45),
        pe('glute-bridge', 4, 2, '15', 45),
      ], notes: '' },
      { id: 'mw-b-d4', day: 4, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mw-b-d5', day: 5, name: 'Strength + Mobility', isRestDay: false, exercises: [
        pe('lunge', 1, 2, '10 each', 60),
        pe('incline-pushup', 2, 2, '10', 60),
        pe('superman', 3, 2, '10', 45),
        pe('cat-cow', 4, 1, '10 breaths', 0),
        pe('child-pose', 5, 1, '30s', 0),
        pe('downward-dog', 6, 1, '30s', 0),
      ], notes: '' },
      { id: 'mw-b-d6', day: 6, name: 'Rest', isRestDay: true, exercises: [] },
      { id: 'mw-b-d7', day: 7, name: 'Rest', isRestDay: true, exercises: [] },
    ],
  },
];

// ============================================================================
// Helper Functions
// ============================================================================

export function getPlanById(id: string): WorkoutPlan | undefined {
  return WORKOUT_PLANS.find(plan => plan.id === id);
}

export function getPlansByGoal(goal: 'weight-loss' | 'muscle-gain' | 'maintain' | 'stay-active' | 'senior-gentle'): WorkoutPlan[] {
  return WORKOUT_PLANS.filter(plan => plan.goal === goal);
}

export function getPlansByLevel(level: 'beginner' | 'intermediate' | 'advanced'): WorkoutPlan[] {
  return WORKOUT_PLANS.filter(plan => plan.level === level);
}

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISE_LIBRARY.find(ex => ex.id === id);
}

export function getExercisesByCategory(category: string): Exercise[] {
  return EXERCISE_LIBRARY.filter(ex => ex.category === category);
}

export function getExercisesByEquipment(equipment: string[]): Exercise[] {
  return EXERCISE_LIBRARY.filter(ex => equipment.some(eq => ex.equipment.includes(eq)));
}

export function getExercisesByDifficulty(difficulty: 'easy' | 'moderate' | 'hard'): Exercise[] {
  return EXERCISE_LIBRARY.filter(ex => ex.difficulty === difficulty);
}