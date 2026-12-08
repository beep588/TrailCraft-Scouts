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
    },
    {
      id: 'bc-hoop-glider',
      title: 'Straw & Paper Hoop Glider',
      category: 'Aviation & Space',
      time: '15 min',
      outdoor: 'Launch a two-loop straw glider across a lawn and test which end flies better in front.',
      indoor: 'Tape a small paper ring to the front and a larger paper ring to the back of a straw and test-fly it!',
      tag: '#aviation',
      badgeId: 'aerodynamics-gliders',
      xp: 25
    },
    {
      id: 'bc-nato-spell',
      title: 'Pilot Phonetic Code Name',
      category: 'Aviation & Space',
      time: '5 min',
      outdoor: 'Call out your scout username using Alpha, Bravo, Charlie while spotting clouds or planes.',
      indoor: 'Write and say your scout username and favorite animal using the NATO phonetic alphabet.',
      tag: '#aviation',
      badgeId: 'plane-spotter',
      xp: 25
    },
    {
      id: 'bc-cloud-shapes',
      title: 'Sky Forecaster Sketch',
      category: 'Aviation & Space',
      time: '10 min',
      outdoor: 'Look up and sketch 3 clouds, labeling whether they look puffy (cumulus), flat (stratus), or wispy (cirrus).',
      indoor: 'Look out a window for 5 minutes, sketch the sky, and predict if it will rain in the next 3 hours.',
      tag: '#aviation',
      badgeId: 'weather-wind',
      xp: 25
    },
    {
      id: 'bc-bowline',
      title: 'Rescue Bowline Speed Run',
      category: 'Camp & Trail',
      time: '5 min',
      outdoor: 'Tie a Bowline loop around a tree branch or pack strap so it holds tight without slipping.',
      indoor: 'Practice the "rabbit comes out of the hole, around the tree, back in the hole" Bowline 3 times.',
      tag: '#knots',
      badgeId: 'knot-tyer',
      xp: 25
    },
    {
      id: 'bc-pace-count',
      title: 'Human Tape Measure',
      category: 'Camp & Trail',
      time: '10 min',
      outdoor: 'Measure 30 feet on a sidewalk and count your exact walking steps so you can measure distance anytime.',
      indoor: 'Measure the longest hallway in your home and count how many steps it takes to walk it heel-to-toe.',
      tag: '#camping',
      badgeId: 'trail-navigator',
      xp: 25
    },
    {
      id: 'bc-treasure-map',
      title: '5-Clue Secret Treasure Map',
      category: 'Camp & Trail',
      time: '15 min',
      outdoor: 'Hide a small object outside and draw a map with landmarks and N/S/E/W arrows for someone to find it.',
      indoor: 'Hide a small toy in a room and draw a hand-drawn floorplan map with an X and 3 directional clues.',
      tag: '#camping',
      badgeId: 'trail-navigator',
      xp: 25
    },
    {
      id: 'bc-mini-tarp',
      title: 'Action-Figure Mini Shelter',
      category: 'Camp & Trail',
      time: '15 min',
      outdoor: 'Build a waterproof leaf-and-twig shelter for a pine cone or small toy outside.',
      indoor: 'Engineer a miniature tent for a small toy using napkins, pencils, tape, and string.',
      tag: '#camping',
      badgeId: 'shelter-builder',
      xp: 25
    },
    {
      id: 'bc-micro-safari',
      title: '3-Foot Micro-Safari',
      category: 'Wildlife & Nature',
      time: '10 min',
      outdoor: 'Mark a 3-foot square of grass or dirt and count how many different plants, rocks, and bugs live inside.',
      indoor: 'Inspect a houseplant, fruit peel, or backyard view up close and list 5 tiny details you never noticed.',
      tag: '#nature',
      badgeId: 'track-bug-detective',
      xp: 25
    },
    {
      id: 'bc-animal-tracks',
      title: 'Mystery Footprint Quiz',
      category: 'Wildlife & Nature',
      time: '10 min',
      outdoor: 'Search damp soil, sand, or snow for pet, bird, or squirrel tracks and trace one on paper.',
      indoor: 'Draw 4 animal footprints (dog, cat, bird, deer) and quiz a family member to guess which is which.',
      tag: '#nature',
      badgeId: 'track-bug-detective',
      xp: 25
    },
    {
      id: 'bc-constellation-cup',
      title: 'Flashlight Star Projector',
      category: 'Wildlife & Nature',
      time: '15 min',
      outdoor: 'Test your star projector on a fence or wall at twilight.',
      indoor: 'Poke the Big Dipper pattern into the bottom of a paper cup and shine a flashlight through it onto a dark wall!',
      tag: '#nature',
      badgeId: 'night-sky-stars',
      xp: 25
    },
    {
      id: 'bc-bird-call',
      title: 'Echo a Local Bird Call',
      category: 'Wildlife & Nature',
      time: '5 min',
      outdoor: 'Listen quietly for a bird song outside and whistle or hum its exact rhythm back.',
      indoor: 'Open a window or listen to 2 local bird calls and invent a silly phrase that matches their rhythm.',
      tag: '#birding',
      badgeId: 'bird-spotter',
      xp: 25
    },
    {
      id: 'bc-robot-algo',
      title: 'Human Robot Algorithm',
      category: 'STEM & Maker',
      time: '10 min',
      outdoor: 'Guide a family member around a yard obstacle using only exact "Forward 3, Turn Left 90" commands.',
      indoor: 'Write a 6-step "robot program" to walk from your chair to the kitchen sink without bumping anything.',
      tag: '#coding',
      badgeId: 'junior-coder',
      xp: 25
    },
    {
      id: 'bc-conductor-hunt',
      title: 'Conductor vs. Insulator Hunt',
      category: 'STEM & Maker',
      time: '5 min',
      outdoor: 'Spot 3 metal conductors and 3 wood/rubber insulators around a porch, bike, or playground.',
      indoor: 'Collect 6 safe household objects (spoon, wooden pencil, foil, eraser, coin, cup) and sort Conductors vs. Insulators.',
      tag: '#maker',
      badgeId: 'circuits-electronics',
      xp: 25
    },
    {
      id: 'bc-tallest-tower',
      title: '10-Minute Tallest Tower',
      category: 'STEM & Maker',
      time: '10 min',
      outdoor: 'Stack flat rocks or sticks into the tallest free-standing cairn you can build.',
      indoor: 'Build the tallest free-standing tower you can using only 10 sheets of paper (or playing cards) and tape.',
      tag: '#maker',
      badgeId: 'maker-woodworking',
      xp: 25
    },
    {
      id: 'bc-parachute',
      title: 'Parachute Drop Engineer',
      category: 'Aviation & Space',
      time: '15 min',
      outdoor: 'Drop a napkin-and-string parachute carrying a small toy from a safe height and time its float.',
      indoor: 'Build a tissue or coffee-filter parachute tied to a paperclip astronaut and test it from a safe standing reach.',
      tag: '#maker',
      badgeId: 'rocketry',
      xp: 25
    },
    {
      id: 'bc-cipher-wheel',
      title: 'Spy Symbol Alphabet',
      category: 'STEM & Maker',
      time: '10 min',
      outdoor: 'Draw a secret trail symbol message on a sidewalk with chalk or twigs.',
      indoor: 'Invent 10 secret spy symbols for letters and write your Scout Username in your brand-new code.',
      tag: '#coding',
      badgeId: 'secret-codes-radio',
      xp: 25
    },
    {
      id: 'bc-agility-course',
      title: '5-Station Agility Course',
      category: 'Fitness & Grit',
      time: '10 min',
      outdoor: 'Set up 5 chalk or cone stations (hop, zigzag, sprint, balance, jump) and time your run.',
      indoor: 'Use pillows or painter’s tape to build a safe 5-station hallway obstacle course and beat your best time!',
      tag: '#fitness',
      badgeId: 'balance-boarder',
      xp: 25
    },
    {
      id: 'bc-pulse-lab',
      title: 'Heartbeat Scientist',
      category: 'Fitness & Grit',
      time: '5 min',
      outdoor: 'Count your 15-second pulse before and right after a 30-second sprint outside.',
      indoor: 'Count your 15-second pulse sitting calm, do 35 jumping jacks, then measure how fast your heart speeds up!',
      tag: '#fitness',
      badgeId: 'morning-athlete',
      xp: 25
    },
    {
      id: 'bc-bike-check',
      title: 'Pit-Crew ABC Bike Check',
      category: 'Fitness & Grit',
      time: '5 min',
      outdoor: 'Inspect Air, Brakes, and Chain on your bike or scooter like a pro mechanic.',
      indoor: 'Practice all 3 bike hand signals (Left, Right, Stop) in front of a mirror until they are instant.',
      tag: '#biking',
      badgeId: 'trail-biker',
      xp: 25
    },
    {
      id: 'bc-firstaid-kit',
      title: 'Pocket First-Aid Audit',
      category: 'Fitness & Grit',
      time: '10 min',
      outdoor: 'Check your backpack or camp kit to make sure bandages and wipes are clean and stocked.',
      indoor: 'Assemble a mini zip-bag first-aid kit (4 bandages, gauze, clean wipe) for your backpack or desk.',
      tag: '#fitness',
      badgeId: 'first-aid-responder',
      xp: 25
    },
    {
      id: 'bc-fruit-water',
      title: 'Camp Spa Infused Water',
      category: 'Camp Kitchen',
      time: '5 min',
      outdoor: 'Pack a chilled lemon or berry water bottle for an outdoor break.',
      indoor: 'Make a refreshing glass of water infused with sliced lemon, orange, cucumber, or berries.',
      tag: '#cooking',
      badgeId: 'hydration-nutrition',
      xp: 25
    },
    {
      id: 'bc-rainbow-snack',
      title: '3-Color Rainbow Snack Plate',
      category: 'Camp Kitchen',
      time: '10 min',
      outdoor: 'Assemble a colorful 3-color snack box for a porch or park picnic.',
      indoor: 'Create a neat snack plate with at least 3 different natural food colors and rate its crunchiness.',
      tag: '#cooking',
      badgeId: 'hydration-nutrition',
      xp: 25
    },
    {
      id: 'bc-thankyou',
      title: 'Secret Gratitude Note',
      category: 'Life Skills & Service',
      time: '10 min',
      outdoor: 'Draw a cheerful thank-you card for a neighbor, coach, or mail carrier.',
      indoor: 'Write a 3-sentence thank-you note and leave it somewhere surprising for a family member to find!',
      tag: '#service',
      badgeId: 'community-helper',
      xp: 25
    },
    {
      id: 'bc-budget-game',
      title: '$15 Camp Store Challenge',
      category: 'Life Skills & Service',
      time: '10 min',
      outdoor: 'Compare unit prices on 2 snack packs next time you visit a store.',
      indoor: 'Pretend you have $15 to pack a 1-day adventure kit (food, water, gear)—write your shopping list without going over!',
      tag: '#service',
      badgeId: 'money-budgeting',
      xp: 25
    },
    {
      id: 'bc-fishing-lure',
      title: 'Design a Dream Fishing Lure',
      category: 'Fishing & Water',
      time: '10 min',
      outdoor: 'Look at how bugs or minnows move on water and sketch a lure that copies them.',
      indoor: 'Draw your own custom fishing lure on paper—name it, color it, and explain what depth it swims at.',
      tag: '#fishing',
      badgeId: 'knot-rig-master',
      xp: 25
    },
    {
      id: 'bc-water-rescue',
      title: 'Reach-or-Throw Rescue Practice',
      category: 'Fishing & Water',
      time: '5 min',
      outdoor: 'Practice tossing a pool noodle, rope, or cushion accurately 12 feet to a target on grass.',
      indoor: 'Practice tossing a lightweight pillow accurately 10 feet to a chair while yelling "Grab on!"',
      tag: '#fishing',
      badgeId: 'water-safety',
      xp: 25
    }
  ];
})(window.TrailCraft);
