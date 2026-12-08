/* 6-Rank Progression Trail & Daily Trail Challenges */
(function (TC) {
  TC.data.RANKS = [
    {
      id: 'trailhead',
      name: 'Trailhead',
      emblem: 'compass',
      coreRequired: 0,
      totalPatches: 0,
      minXp: 0,
      motto: 'Every great expedition starts with the first step.'
    },
    {
      id: 'scout-pup',
      name: 'Scout Pup',
      emblem: 'pinecone',
      coreRequired: 1,
      totalPatches: 2,
      minXp: 200,
      motto: 'Curious eyes, steady hands, ready to learn.'
    },
    {
      id: 'tracker',
      name: 'Tracker',
      emblem: 'paw',
      coreRequired: 2,
      totalPatches: 6,
      minXp: 650,
      motto: 'Spotting clues and building reliable field habits.'
    },
    {
      id: 'pathfinder',
      name: 'Pathfinder',
      emblem: 'mountain',
      coreRequired: 4,
      totalPatches: 14,
      minXp: 1500,
      motto: 'Charting new routes in city, backyard, or woods.'
    },
    {
      id: 'ranger',
      name: 'Ranger',
      emblem: 'twinpines',
      coreRequired: 6,
      totalPatches: 26,
      minXp: 3000,
      motto: 'Dependable, resourceful, and helpful to the whole Den.'
    },
    {
      id: 'summit-eagle',
      name: 'Summit Eagle',
      emblem: 'eagle',
      coreRequired: 9,
      totalPatches: 42,
      minXp: 5200,
      motto: 'A true TrailCraft leader who inspires younger scouts.'
    }
  ];

  TC.data.DAILY_CHALLENGES = [
    {
      id: 'dc-knots',
      title: '60-Second Square Knot Sprint',
      description: 'Tie a clean Square Knot using a shoelace or paracord, then untie it smoothly.',
      tag: '#knots',
      xp: 40
    },
    {
      id: 'dc-birds',
      title: 'Window or Sidewalk Bird Count',
      description: 'Spot 3 birds from a window, balcony, park, or yard and note their colors.',
      tag: '#birding',
      xp: 40
    },
    {
      id: 'dc-fitness',
      title: 'Morning Ranger Circuit',
      description: 'Complete 15 jumping jacks, 10 squats, and a 30-second plank anywhere indoors or out.',
      tag: '#fitness',
      xp: 40
    },
    {
      id: 'dc-cooking',
      title: 'Hydration & Trail Fuel Check',
      description: 'Fill a water bottle and assemble a healthy snack with at least two food groups.',
      tag: '#cooking',
      xp: 40
    },
    {
      id: 'dc-aviation',
      title: 'Paper Glider Distance Test',
      description: 'Fold a paper glider and test how bending the back edge changes its flight path.',
      tag: '#aviation',
      xp: 40
    },
    {
      id: 'dc-service',
      title: 'Leave It Better Mission',
      description: 'Tidy a shared room, pick up 5 pieces of litter safely, or help with a household chore.',
      tag: '#service',
      xp: 40
    }
  ];
})(window.TrailCraft);
