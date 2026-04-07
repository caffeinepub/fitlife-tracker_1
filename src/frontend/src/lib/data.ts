export interface Exercise {
  id: string;
  name: string;
  description: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  color: string;
  exercises: Exercise[];
}

export const CATEGORIES: Category[] = [
  {
    id: "belly-fat",
    name: "Belly Fat Loss",
    iconName: "Flame",
    color: "#f97316",
    exercises: [
      {
        id: "belly-fat-1",
        name: "Crunches",
        description: "3 sets × 20 reps — targets core",
        category: "belly-fat",
      },
      {
        id: "belly-fat-2",
        name: "Plank",
        description: "3 sets × 30 sec — full core stability",
        category: "belly-fat",
      },
      {
        id: "belly-fat-3",
        name: "Bicycle Crunch",
        description: "3 sets × 15 reps — obliques",
        category: "belly-fat",
      },
      {
        id: "belly-fat-4",
        name: "Leg Raises",
        description: "3 sets × 12 reps — lower abs",
        category: "belly-fat",
      },
      {
        id: "belly-fat-5",
        name: "Mountain Climbers",
        description: "3 sets × 20 reps — cardio + core",
        category: "belly-fat",
      },
    ],
  },
  {
    id: "abs",
    name: "Six-Pack Abs",
    iconName: "Zap",
    color: "#22b573",
    exercises: [
      {
        id: "abs-1",
        name: "Reverse Crunches",
        description: "3 sets × 15 reps",
        category: "abs",
      },
      {
        id: "abs-2",
        name: "V-Ups",
        description: "3 sets × 12 reps",
        category: "abs",
      },
      {
        id: "abs-3",
        name: "Dragon Flag",
        description: "3 sets × 8 reps",
        category: "abs",
      },
      {
        id: "abs-4",
        name: "Hollow Body Hold",
        description: "3 sets × 20 sec",
        category: "abs",
      },
      {
        id: "abs-5",
        name: "Ab Wheel Rollout",
        description: "3 sets × 10 reps",
        category: "abs",
      },
    ],
  },
  {
    id: "cardio",
    name: "Cardio",
    iconName: "Heart",
    color: "#ef4444",
    exercises: [
      {
        id: "cardio-1",
        name: "Jumping Jacks",
        description: "3 sets × 30 reps",
        category: "cardio",
      },
      {
        id: "cardio-2",
        name: "High Knees",
        description: "3 sets × 30 sec",
        category: "cardio",
      },
      {
        id: "cardio-3",
        name: "Burpees",
        description: "3 sets × 10 reps",
        category: "cardio",
      },
      {
        id: "cardio-4",
        name: "Jump Rope",
        description: "3 sets × 1 min",
        category: "cardio",
      },
      {
        id: "cardio-5",
        name: "Box Jumps",
        description: "3 sets × 10 reps",
        category: "cardio",
      },
    ],
  },
  {
    id: "yoga",
    name: "Yoga",
    iconName: "Wind",
    color: "#8b5cf6",
    exercises: [
      {
        id: "yoga-1",
        name: "Sun Salutation",
        description: "5 rounds — full body warm-up",
        category: "yoga",
      },
      {
        id: "yoga-2",
        name: "Warrior I",
        description: "3 × 30 sec each side — leg strength",
        category: "yoga",
      },
      {
        id: "yoga-3",
        name: "Downward Dog",
        description: "3 × 30 sec — hamstrings + shoulders",
        category: "yoga",
      },
      {
        id: "yoga-4",
        name: "Child's Pose",
        description: "3 × 30 sec — rest + stretch",
        category: "yoga",
      },
      {
        id: "yoga-5",
        name: "Tree Pose",
        description: "3 × 30 sec each side — balance",
        category: "yoga",
      },
    ],
  },
];

export const DEFAULT_HABITS = [
  { name: "Wake Up Early", icon: "☀️" },
  { name: "Complete Homework", icon: "📚" },
  { name: "Read Books", icon: "📖" },
  { name: "Learn a Hobby", icon: "🎯" },
  { name: "Play Games (Time Limit)", icon: "🎮" },
];

export const MOTIVATIONAL_QUOTES = [
  "The only bad workout is the one that didn't happen.",
  "Push yourself, because no one else is going to do it for you.",
  "Success starts with self-discipline.",
  "Don't limit your challenges. Challenge your limits.",
  "Your body can stand almost anything. It's your mind you have to convince.",
  "Take care of your body. It's the only place you have to live.",
  "Fitness is not about being better than someone else. It's about being better than you used to be.",
  "The hardest lift is lifting your butt off the couch.",
  "A one-hour workout is 4% of your day. No excuses.",
  "You don't have to be great to start, but you have to start to be great.",
  "Small steps every day add up to big changes.",
  "Believe in yourself and all that you are.",
];
