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

  TC.data.BORED_CHALLENGES = [
    {
      id: 'bc-glider',
      title: 'Hallway Paper Glider Record',
      category: 'Aviation & Space',
      time: '10 min',
      outdoor: 'Fold a dart paper plane and measure your longest glide across a yard or park.',
      indoor: 'Fold a dart paper plane, fly it down a hallway, and bend the wing tips to beat your best distance.',
      tag: '#aviation',
      badgeId: 'aerodynamics-gliders',
      xp: 25
    },
    {
      id: 'bc-knots',
      title: 'Eyes-Closed Knot Challenge',
      category: 'Camp & Trail',
      time: '5 min',
      outdoor: 'Tie a Square Knot on a camp cord or rope behind your back or with eyes closed.',
      indoor: 'Grab a shoelace or hoodie string and tie 3 clean Square Knots as fast as you can.',
      tag: '#knots',
      badgeId: 'knot-tyer',
      xp: 25
    },
    {
      id: 'bc-birds',
      title: '5-Minute Bird & Sky Watch',
      category: 'Wildlife & Nature',
      time: '5 min',
      outdoor: 'Sit quietly outside for 5 minutes and count every bird you see or hear.',
      indoor: 'Look out a window or balcony for 5 minutes and log every bird or cloud shape you spot.',
      tag: '#birding',
      badgeId: 'bird-spotter',
      xp: 25
    },
    {
      id: 'bc-cipher',
      title: 'Secret Caesar Cipher Note',
      category: 'STEM & Maker',
      time: '10 min',
      outdoor: 'Write a coded clue using +2 letter shift and hide it for a friend or sibling.',
      indoor: 'Shift every letter forward by +2 (A→C, B→D) to write a secret message and see if family can crack it.',
      tag: '#coding',
      badgeId: 'secret-codes-radio',
      xp: 25
    },
    {
      id: 'bc-bridge',
      title: 'Paper Bridge Strength Test',
      category: 'STEM & Maker',
      time: '15 min',
      outdoor: 'Build a tiny twig bridge across two rocks and test how many pebbles it holds.',
      indoor: 'Fold one sheet of paper like an accordion between two books and see how many coins or toys it holds.',
      tag: '#maker',
      badgeId: 'maker-woodworking',
      xp: 25
    },
    {
      id: 'bc-balance',
      title: 'Flamingo Balance Duel',
      category: 'Fitness & Grit',
      time: '5 min',
      outdoor: 'Time how long you can balance on one foot on grass, then switch feet.',
      indoor: 'Hold a 30-second one-foot balance on each leg—then try it while touching your nose!',
      tag: '#fitness',
      badgeId: 'balance-boarder',
      xp: 25
    },
    {
      id: 'bc-snack',
      title: 'Invent a Custom Trail Mix',
      category: 'Camp Kitchen',
      time: '10 min',
      outdoor: 'Pack a custom snack cup for a neighborhood walk.',
      indoor: 'Combine 3+ pantry ingredients (cereal, pretzels, fruit, seeds) and give your new Trail Mix a cool name.',
      tag: '#cooking',
      badgeId: 'trail-snack-chef',
      xp: 25
    },
    {
      id: 'bc-fort',
      title: '5-Minute Shelter Architect',
      category: 'Camp & Trail',
      time: '15 min',
      outdoor: 'Drape a sheet or tarp over a fence or low branch to make a shady camp spot.',
      indoor: 'Build a cozy blanket-and-chair lean-to shelter and read or draw inside it for 10 minutes.',
      tag: '#camping',
      badgeId: 'shelter-builder',
      xp: 25
    },
    {
      id: 'bc-morse',
      title: 'Flashlight SOS Signal',
      category: 'STEM & Maker',
      time: '5 min',
      outdoor: 'Practice flashing SOS (... --- ...) with a flashlight or tapping sticks.',
      indoor: 'Dim the lights and flash SOS (... --- ...) on a wall using a flashlight, or tap it on a table.',
      tag: '#coding',
      badgeId: 'secret-codes-radio',
      xp: 25
    },
    {
      id: 'bc-compass',
      title: 'Room-to-Room Compass Hunt',
      category: 'Camp & Trail',
      time: '10 min',
      outdoor: 'Walk 10 steps North, 5 East, 10 South, and 5 West—see if you land where you started!',
      indoor: 'Find which wall faces North, then walk a mini N/E/S/W square across your living room.',
      tag: '#camping',
      badgeId: 'trail-navigator',
      xp: 25
    },
    {
      id: 'bc-goodturn',
      title: 'Stealth Good Turn Mission',
      category: 'Life Skills & Service',
      time: '10 min',
      outdoor: 'Bring in a bin, water a plant, or pick up 5 pieces of litter safely.',
      indoor: 'Do one helpful chore (fold towels, straighten shoes, wipe a counter) without anyone asking!',
      tag: '#service',
      badgeId: 'community-helper',
      xp: 25
    },
    {
      id: 'bc-fitness',
      title: 'Ranger 3-Minute Energy Burst',
      category: 'Fitness & Grit',
      time: '5 min',
      outdoor: 'Sprint to a tree or lamp post and back 3 times, then do 10 jumping jacks.',
      indoor: 'Do 20 jumping jacks, 10 squats, 10 mountain climbers, and a 20-second plank.',
      tag: '#fitness',
      badgeId: 'morning-athlete',
      xp: 25
    },
    {
      id: 'bc-leaf',
      title: 'Texture Rubbing Detective',
      category: 'Wildlife & Nature',
      time: '10 min',
      outdoor: 'Place paper over tree bark or a fallen leaf and rub with a crayon or pencil.',
      indoor: 'Make 3 mystery texture rubbings (coin, leaf, brick, or fabric) and quiz someone to guess them.',
      tag: '#nature',
      badgeId: 'plant-tree-id',
      xp: 25
    },
    {
      id: 'bc-straw-rocket',
      title: 'Mini Straw Rocket Launch',
      category: 'Aviation & Space',
      time: '15 min',
      outdoor: 'Launch a paper straw rocket outside and see how wind changes its curve.',
      indoor: 'Roll a small paper tube around a straw, tape the tip shut, add 3 tiny fins, and blow to launch!',
      tag: '#aviation',
      badgeId: 'rocketry',
      xp: 25
    },
    {
      id: 'bc-measure',
      title: 'Tape-Measure Scavenger Hunt',
      category: 'Life Skills & Service',
      time: '10 min',
      outdoor: 'Find one outdoor object close to 6 inches and one close to 3 feet.',
      indoor: 'Guess the length of 3 household items, then measure them with a ruler or tape measure to see how close you got.',
      tag: '#maker',
      badgeId: 'tool-master',
      xp: 25
    },
    {
      id: 'bc-cast',
      title: 'Backyard / Basket Casting Aim',
      category: 'Fishing & Water',
      time: '10 min',
      outdoor: 'Toss a soft ball or practice plug at a target circle on grass 10 times.',
      indoor: 'Practice gentle underhand accuracy tossing rolled-up socks into a laundry basket from 10 feet away.',
      tag: '#fishing',
      badgeId: 'angler',
      xp: 25
    }
  ];
})(window.TrailCraft);
