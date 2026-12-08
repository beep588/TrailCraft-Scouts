/* 32 Unique Base Badges × 3 Tiers (Bronze, Silver, Gold) = 96 Earnable Patches */
(function (TC) {
  function makeBadge(cfg) {
    return {
      id: cfg.id,
      name: cfg.name,
      trackId: cfg.trackId,
      shape: cfg.shape,
      iconId: cfg.iconId,
      difficulty: cfg.difficulty || 'quick',
      isCore: Boolean(cfg.isCore),
      tags: cfg.tags || [],
      fieldGuide: {
        summary: cfg.summary,
        tips: cfg.tips,
        ageHint: cfg.ageHint || {
          junior: 'Ask an adult to spot you and keep each step fun and short.',
          trail: 'Try doing the steps from memory and teaching a friend or sibling.',
          senior: 'Document your results in your Field Logbook and test edge cases.'
        }
      },
      tiers: {
        bronze: { xp: 100, tasks: cfg.bronze },
        silver: { xp: 150, tasks: cfg.silver },
        gold: { xp: 250, tasks: cfg.gold }
      },
      quiz: cfg.quiz
    };
  }

  TC.data.BADGES = [
    // ==================== 1. CAMP & TRAIL ====================
    makeBadge({
      id: 'knot-tyer',
      name: 'Knot Tyer',
      trackId: 'camp-trail',
      shape: 'circle',
      iconId: 'knot',
      difficulty: 'quick',
      isCore: true,
      tags: ['#knots', '#camping'],
      summary: 'Good knots hold tight under load and untie easily when camp breaks down.',
      tips: [
        'Use two different colored shoelaces when learning so you can track each end.',
        'Dress your knot neatly—straight loops grip stronger than messy tangles.'
      ],
      bronze: [
        { id: 'kt-b1', title: 'Tie a Square Knot (Reef Knot)', outdoor: 'Join two camp cords around a bundle of sticks.', indoor: 'Join two shoelaces or hoodie strings cleanly.', logTag: '#knots', logTarget: 1 },
        { id: 'kt-b2', title: 'Tie a Two Half-Hitches loop', outdoor: 'Secure a cord to a tree branch or fence post.', indoor: 'Tie a cord securely to a chair leg or doorknob.' }
      ],
      silver: [
        { id: 'kt-s1', title: 'Tie a Bowline rescue loop', outdoor: 'Tie a non-slip loop around a backpack strap.', indoor: 'Practice the "rabbit out of the hole" bowline 3 times.', logTag: '#knots', logTarget: 2 },
        { id: 'kt-s2', title: 'Coil and store rope tangle-free', outdoor: 'Coil a camp rope using a neat hank.', indoor: 'Coil a jump rope or extension cord neatly.' }
      ],
      gold: [
        { id: 'kt-g1', title: 'Tie a Taut-Line Hitch', outdoor: 'Stake an adjustable tent guyline.', indoor: 'Make an adjustable clothesline between two chairs.' },
        { id: 'kt-g2', title: 'Teach 2 knots to someone else', outdoor: 'Coach a friend or family member outside.', indoor: 'Run a 5-minute knot clinic at the kitchen table.', logTag: '#knots', logTarget: 3 }
      ],
      quiz: [
        { question: 'Which knot joins two ropes of equal thickness?', options: ['Square Knot', 'Slip Knot', 'Overhand'], answerIndex: 0, explanation: 'A Square Knot lies flat and holds two equal cords securely.' },
        { question: 'What makes a Bowline special?', options: ['It slides tighter', 'It forms a loop that will not slip', 'It only works wet'], answerIndex: 1, explanation: 'The Bowline creates a fixed loop that stays easy to untie.' },
        { question: 'Which knot lets you adjust tension on a tarp line?', options: ['Taut-Line Hitch', 'Granny Knot', 'Shoelace Bow'], answerIndex: 0, explanation: 'A Taut-Line Hitch slides to tighten and locks under tension.' }
      ]
    }),

    makeBadge({
      id: 'shelter-builder',
      name: 'Shelter Builder',
      trackId: 'camp-trail',
      shape: 'shield',
      iconId: 'tent',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#camping', '#knots'],
      summary: 'A smart shelter blocks wind, sheds rain, and sits on safe, flat ground.',
      tips: [
        'Always look up for loose dead branches ("widowmakers") before pitching outside.',
        'Angle your roof so water runs away from where you sit.'
      ],
      bronze: [
        { id: 'sb-b1', title: 'Build a simple lean-to shelter', outdoor: 'Pitch a tarp or sheet against a low branch or fence.', indoor: 'Build a sturdy blanket-and-chair lean-to fort.', logTag: '#camping', logTarget: 1 },
        { id: 'sb-b2', title: 'Check site safety checklist', outdoor: 'Inspect for flat ground, drainage, and overhead hazards.', indoor: 'Sketch a safe campsite map showing tent, stove, and water zones.' }
      ],
      silver: [
        { id: 'sb-s1', title: 'Test wind & rain proofing', outdoor: 'Anchor all four corners with stakes or rocks.', indoor: 'Test a mini paper/foil model shelter with a spray bottle.' },
        { id: 'sb-s2', title: 'Pack a shelter repair kit', outdoor: 'Gather spare cord, tape, and clothespins for camp.', indoor: 'Assemble a pouch with string, binder clips, and duct tape.' }
      ],
      gold: [
        { id: 'sb-g1', title: 'Pitch an A-frame ridge shelter', outdoor: 'Run a ridgeline between two posts/trees and pitch an A-frame.', indoor: 'Engineer a full-size A-frame fort using a taut ridgeline.' },
        { id: 'sb-g2', title: 'Complete a cozy shelter hangout', outdoor: 'Read or eat a snack inside your backyard/camp shelter.', indoor: 'Camp out for a movie or reading hour inside your fort.', logTag: '#camping', logTarget: 2 }
      ],
      quiz: [
        { question: 'Where should you avoid pitching a tent?', options: ['Flat high ground', 'Dry creek beds or low puddles', 'Near a windbreak'], answerIndex: 1, explanation: 'Low ground and dry creek beds can flood quickly in rain.' },
        { question: 'Why check overhead before building a shelter?', options: ['To find clouds', 'To avoid dead falling branches', 'To hear birds'], answerIndex: 1, explanation: 'Dead branches can fall unexpectedly in wind.' },
        { question: 'What helps a tarp shed rain?', options: ['Flat sagging roof', 'Sloped taut ridgeline', 'Poking holes'], answerIndex: 1, explanation: 'A taut sloped roof directs rain off the sides.' }
      ]
    }),

    makeBadge({
      id: 'trail-navigator',
      name: 'Trail Navigator',
      trackId: 'camp-trail',
      shape: 'diamond',
      iconId: 'compass',
      difficulty: 'quick',
      isCore: true,
      tags: ['#camping', '#nature'],
      summary: 'Maps and compasses turn unfamiliar streets and trails into clear adventures.',
      tips: [
        'Remember "Never Eat Soggy Waffles" for North, East, South, West clockwise.',
        'The sun rises roughly in the East and sets in the West.'
      ],
      bronze: [
        { id: 'tn-b1', title: 'Find all 4 cardinal directions', outdoor: 'Use a compass or the sun to point N, E, S, W on a walk.', indoor: 'Label N, E, S, W walls in your home using a phone compass or map.' },
        { id: 'tn-b2', title: 'Read a map legend and scale', outdoor: 'Identify 3 symbols on a park trail map.', indoor: 'Find 3 symbols and measure a route on a city or transit map.' }
      ],
      silver: [
        { id: 'tn-s1', title: 'Draw a hand-drawn route map', outdoor: 'Map a 10-minute neighborhood or park loop with landmarks.', indoor: 'Draw a floorplan map of your apartment/house with a compass rose.' },
        { id: 'tn-s2', title: 'Measure your pace count', outdoor: 'Count how many steps you take in 50 feet on a sidewalk or trail.', indoor: 'Measure a 20-foot hallway and count your exact steps.' }
      ],
      gold: [
        { id: 'tn-g1', title: 'Design a 5-clue compass treasure hunt', outdoor: 'Create bearing clues in a park or yard.', indoor: 'Create N/S/E/W step clues across rooms for family to solve.' },
        { id: 'tn-g2', title: 'Know the S.T.O.P. lost rule', outdoor: 'Recite Stop, Think, Observe, Plan before a hike.', indoor: 'Make a pocket S.T.O.P. card for your backpack.' }
      ],
      quiz: [
        { question: 'Which direction does a magnetic compass needle point?', options: ['True South', 'Magnetic North', 'Straight East'], answerIndex: 1, explanation: 'The red magnetized end aligns with Earth’s magnetic North.' },
        { question: 'What does the S in S.T.O.P. stand for if lost?', options: ['Sprint', 'Stop', 'Shout'], answerIndex: 1, explanation: 'Stop moving first so you stay calm and don’t wander farther.' },
        { question: 'What tells you what symbols mean on a map?', options: ['The Legend / Key', 'The Border', 'The Date'], answerIndex: 0, explanation: 'The map legend explains every trail, water, and landmark icon.' }
      ]
    }),

    makeBadge({
      id: 'leave-no-trace',
      name: 'Leave No Trace',
      trackId: 'camp-trail',
      shape: 'hexagon',
      iconId: 'leaf',
      difficulty: 'quick',
      isCore: true,
      tags: ['#camping', '#service', '#nature'],
      summary: 'Real scouts leave every trail, park, and sidewalk cleaner than they found it.',
      tips: [
        'Pack it in, pack it out—even apple cores and orange peels take months to break down.',
        'Respect wildlife by observing from a safe distance.'
      ],
      bronze: [
        { id: 'lnt-b1', title: 'Learn the 7 Leave No Trace basics', outdoor: 'Spot 2 ways visitors protect a local park.', indoor: 'List 3 ways Leave No Trace applies in city neighborhoods.' },
        { id: 'lnt-b2', title: 'Do a mini trash sweep', outdoor: 'Safely pick up 5 pieces of litter with gloves or a bag.', indoor: 'Sort household recyclables and trash properly for 2 days.', logTag: '#service', logTarget: 1 }
      ],
      silver: [
        { id: 'lnt-s1', title: 'Zero-waste snack pack', outdoor: 'Bring reusable containers on an outing.', indoor: 'Pack a lunch or snack with zero single-use plastic.' },
        { id: 'lnt-s2', title: 'Protect plants and wildlife', outdoor: 'Stay strictly on marked paths during a walk.', indoor: 'Make a poster explaining why we don’t feed wild animals.' }
      ],
      gold: [
        { id: 'lnt-g1', title: 'Lead a 15-minute cleanup mission', outdoor: 'Clean a block, playground, or trailhead with an adult.', indoor: 'Organize a home recycling & battery-disposal station.', logTag: '#service', logTarget: 2 },
        { id: 'lnt-g2', title: 'Take the Trail Steward Pledge', outdoor: 'Share one Leave No Trace tip with a friend.', indoor: 'Write your personal Outdoor & Urban Stewardship Pledge.' }
      ],
      quiz: [
        { question: 'Should you toss an apple core into the bushes on a trail?', options: ['Yes, it disappears fast', 'No, pack it out so wildlife stays healthy', 'Only in summer'], answerIndex: 1, explanation: 'Human food scraps attract animals to trails and can make them sick.' },
        { question: 'Why stay on established trails?', options: ['To protect fragile soil and plants', 'To walk slower', 'No reason'], answerIndex: 0, explanation: 'Cutting trails causes erosion and crushes native habitats.' },
        { question: 'What is the thumb rule for watching wildlife?', options: ['Get as close as possible', 'If your thumb covers the animal at arm’s length, you are safer', 'Offer them snacks'], answerIndex: 1, explanation: 'Keeping generous distance keeps both you and wildlife safe.' }
      ]
    }),

    // ==================== 2. FISHING & WATER ====================
    makeBadge({
      id: 'angler',
      name: 'Angler',
      trackId: 'fishing-water',
      shape: 'banner',
      iconId: 'fish',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#fishing'],
      summary: 'Patience, smart casting, and gentle catch-and-release make a great angler.',
      tips: [
        'Wet your hands before holding a fish so you protect its natural slime coat.',
        'Check local fishing regulations before casting at any pond or pier.'
      ],
      bronze: [
        { id: 'an-b1', title: 'Identify 3 local fish species', outdoor: 'Check a pond/pier sign or fish guide near water.', indoor: 'Research 3 fish that live in your state’s waters and sketch one.', logTag: '#fishing', logTarget: 1 },
        { id: 'an-b2', title: 'Practice safe casting aim', outdoor: 'Cast a hookless practice plug at a target on grass or water.', indoor: 'Practice an underhand target toss into a laundry basket 10 times.' }
      ],
      silver: [
        { id: 'an-s1', title: 'Learn catch-and-release care', outdoor: 'Review barbless hooks and wet-hand handling.', indoor: 'List the 4 steps to release a fish safely back to water.' },
        { id: 'an-s2', title: 'Go on a fishing or water-watching trip', outdoor: 'Spend 30 minutes fishing or watching anglers at a pier/pond.', indoor: 'Watch an instructional casting video and build a paper tackle checklist.', logTag: '#fishing', logTarget: 2 }
      ],
      gold: [
        { id: 'an-g1', title: 'Log a full Angling Field Report', outdoor: 'Record water temp/weather, bait used, and what you saw.', indoor: 'Plan a complete beginner tackle box budget under $25.', logTag: '#fishing', logTarget: 3 },
        { id: 'an-g2', title: 'Master hook safety rules', outdoor: 'Always look behind you before every cast.', indoor: 'Teach someone the "check behind you" casting safety rule.' }
      ],
      quiz: [
        { question: 'Why wet your hands before touching a fish?', options: ['To wash off soap', 'To protect its slimy protective coat', 'To make it heavier'], answerIndex: 1, explanation: 'Dry hands remove the protective mucus layer that prevents infection.' },
        { question: 'What should you always do before casting?', options: ['Close your eyes', 'Check behind and beside you for people and branches', 'Run forward'], answerIndex: 1, explanation: 'Checking your backcast zone prevents accidental snags and injuries.' },
        { question: 'What helps a hooked fish survive catch-and-release?', options: ['Keep it in the water as much as possible', 'Hold it by the gills', 'Leave it on dry grass'], answerIndex: 0, explanation: 'Minimizing air exposure gives the fish the best chance to swim away strong.' }
      ]
    }),

    makeBadge({
      id: 'knot-rig-master',
      name: 'Knot & Rig Master',
      trackId: 'fishing-water',
      shape: 'circle',
      iconId: 'hook',
      difficulty: 'quick',
      isCore: false,
      tags: ['#fishing', '#knots'],
      summary: 'Strong fishing knots and balanced rigs keep your line secure without tangles.',
      tips: [
        'Always moisten monofilament line before cinching a knot tight.',
        'Practice fishing knots first with yarn and a keyring instead of a sharp hook!'
      ],
      bronze: [
        { id: 'kr-b1', title: 'Tie an Improved Clinch Knot', outdoor: 'Practice on fishing line with a practice weight.', indoor: 'Practice with string or yarn tied to a paperclip or keyring.', logTag: '#knots', logTarget: 1 },
        { id: 'kr-b2', title: 'Know the parts of a bobber rig', outdoor: 'Set up bobber, split-shot weight, and hookless swivel.', indoor: 'Draw and label a bobber, sinker, swivel, and lure diagram.' }
      ],
      silver: [
        { id: 'kr-s1', title: 'Tie a Palomar Knot', outdoor: 'Tie a strong Palomar knot onto a swivel.', indoor: 'Tie a Palomar knot on a keyring 3 times without peeking.', logTag: '#fishing', logTarget: 1 },
        { id: 'kr-s2', title: 'Pack out tangled line safely', outdoor: 'Store spare line neatly in a pouch so wildlife never gets tangled.', indoor: 'Make a mini recycled-cardboard line spool.' }
      ],
      gold: [
        { id: 'kr-g1', title: 'Match 3 lures to water depth', outdoor: 'Compare topwater, mid-depth, and bottom rigs.', indoor: 'Design your own custom fishing lure on paper and explain how it moves.' },
        { id: 'kr-g2', title: 'Pass the 2-minute rig challenge', outdoor: 'Tie both Clinch and Palomar knots cleanly.', indoor: 'Time yourself tying both knots smoothly with cord.' }
      ],
      quiz: [
        { question: 'Why moisten nylon fishing line before tightening a knot?', options: ['To reduce friction heat that weakens line', 'To make it shiny', 'To change its color'], answerIndex: 0, explanation: 'Friction burns nylon line; wetting it keeps the knot strong.' },
        { question: 'What is a safe way to practice fishing knots indoors?', options: ['Use sharp treble hooks', 'Use yarn/string and a keyring or paperclip', 'Throw hooks on the floor'], answerIndex: 1, explanation: 'A keyring and string let you master the wraps with zero risk.' },
        { question: 'What does a bobber (float) do?', options: ['Suspends bait at a chosen depth and signals bites', 'Makes the rod heavier', 'Cuts the line'], answerIndex: 0, explanation: 'Bobbers hold bait off the bottom and dip when a fish bites.' }
      ]
    }),

    makeBadge({
      id: 'tide-weather-reader',
      name: 'Tide & Weather Reader',
      trackId: 'fishing-water',
      shape: 'hexagon',
      iconId: 'wave',
      difficulty: 'quick',
      isCore: false,
      tags: ['#fishing', '#aviation', '#nature'],
      summary: 'Water and sky give clues about storms, currents, and the best times to explore.',
      tips: [
        'Tides are pulled primarily by the Moon’s gravity.',
        'Tall dark anvil-shaped cumulonimbus clouds signal approaching thunderstorms.'
      ],
      bronze: [
        { id: 'tw-b1', title: 'Identify 3 cloud types', outdoor: 'Spot cumulus, stratus, or cirrus clouds outside.', indoor: 'Look out a window or sky photos and sketch 3 cloud types.' },
        { id: 'tw-b2', title: 'Read a local weather or tide chart', outdoor: 'Check wind speed and rain chance before heading out.', indoor: 'Look up today’s high/low tide for the nearest coast or local river level.' }
      ],
      silver: [
        { id: 'tw-s1', title: 'Track weather for 3 days', outdoor: 'Log sky, wind, and temperature outside.', indoor: 'Keep a 3-day window weather log in your Field Logbook.', logTag: '#nature', logTarget: 2 },
        { id: 'tw-s2', title: 'Learn lightning safety ("When Thunder Roars")', outdoor: 'Identify the nearest sturdy shelter at a park or beach.', indoor: 'Explain the 30-minute wait rule after thunder to a family member.' }
      ],
      gold: [
        { id: 'tw-g1', title: 'Explain spring vs. neap tides', outdoor: 'Compare moon phase with local tide swing.', indoor: 'Draw a Sun-Earth-Moon diagram showing how tides work.' },
        { id: 'tw-g2', title: 'Make a 24-hour forecast', outdoor: 'Predict tomorrow’s weather using clouds and wind.', indoor: 'Compare your own prediction with the next day’s actual weather.' }
      ],
      quiz: [
        { question: 'What mainly causes ocean tides on Earth?', options: ['Wind gusts', 'The Moon’s gravitational pull', 'Passing ships'], answerIndex: 1, explanation: 'The Moon’s gravity pulls ocean water into tidal bulges.' },
        { question: 'What should you do when you hear thunder near water?', options: ['Keep swimming', 'Leave water immediately and go indoors', 'Stand under a tall tree'], answerIndex: 1, explanation: 'When thunder roars, go indoors—open water is very dangerous in lightning.' },
        { question: 'Which cloud type often brings thunderstorms?', options: ['Cumulonimbus', 'Thin Cirrus', 'Morning fog'], answerIndex: 0, explanation: 'Tall, towering cumulonimbus clouds produce lightning and heavy rain.' }
      ]
    }),

    makeBadge({
      id: 'water-safety',
      name: 'Water Safety',
      trackId: 'fishing-water',
      shape: 'shield',
      iconId: 'lifering',
      difficulty: 'quick',
      isCore: true,
      tags: ['#fishing', '#fitness'],
      summary: 'Smart scouts know how to stay safe around pools, lakes, rivers, and oceans.',
      tips: [
        'Always swim with a buddy and adult supervision—never alone.',
        'Remember "Reach or Throw, Don’t Go" if someone struggles in water.'
      ],
      bronze: [
        { id: 'ws-b1', title: 'Master the Buddy System rule', outdoor: 'Pair up with a buddy at a pool, splash pad, or lake.', indoor: 'Explain the 3 rules of the Buddy System to an adult.' },
        { id: 'ws-b2', title: 'Check a life jacket (PFD) fit', outdoor: 'Try on a life jacket and do the shoulder-lift fit test.', indoor: 'List 3 signs of a properly fitted Coast Guard–approved life jacket.' }
      ],
      silver: [
        { id: 'ws-s1', title: 'Learn "Reach or Throw, Don’t Go"', outdoor: 'Practice tossing a floating cushion or rope to a target on grass.', indoor: 'Practice tossing a pillow/towel accurately 10 feet to a sibling or chair.' },
        { id: 'ws-s2', title: 'Spot rip current escape rules', outdoor: 'Look for beach warning flags on a coastal visit.', indoor: 'Draw how to swim parallel to shore to escape a rip current.' }
      ],
      gold: [
        { id: 'ws-g1', title: 'Create a Family Water Safety Plan', outdoor: 'Review pool or lake rules before a trip.', indoor: 'Write a 5-point Water Safety checklist for summer outings.' },
        { id: 'ws-g2', title: 'Know cold-water & sun-safety basics', outdoor: 'Apply sunscreen and hydrate during water play.', indoor: 'Explain why cold water drains strength fast and why PFDs matter.' }
      ],
      quiz: [
        { question: 'What does "Reach or Throw, Don’t Go" mean?', options: ['Jump in immediately', 'Extend an object or throw flotation instead of jumping in', 'Run away'], answerIndex: 1, explanation: 'Jumping in can put a second person in danger; reach or throw flotation first.' },
        { question: 'How do you escape an ocean rip current?', options: ['Swim straight against it', 'Swim parallel to the shoreline', 'Dive underwater'], answerIndex: 1, explanation: 'Rip currents are narrow; swimming parallel to shore gets you out of the pull.' },
        { question: 'When should a life jacket ride up over your chin?', options: ['Always', 'Never—it is too loose if it lifts past your chin', 'Only in lakes'], answerIndex: 1, explanation: 'A properly snug PFD will not lift above your chin or ears.' }
      ]
    }),

    // ==================== 3. WILDLIFE & NATURE ====================
    makeBadge({
      id: 'bird-spotter',
      name: 'Bird Spotter',
      trackId: 'wildlife-nature',
      shape: 'circle',
      iconId: 'bird',
      difficulty: 'quick',
      isCore: false,
      tags: ['#birding', '#nature'],
      summary: 'From city pigeons and hawks to forest owls, birds are everywhere once you look up.',
      tips: [
        'Notice 4 clues: size, beak shape, main color, and what the bird is doing.',
        'Early morning is the busiest time for bird calls.'
      ],
      bronze: [
        { id: 'bs-b1', title: 'Spot and log 3 different birds', outdoor: 'Look in a park, yard, or street trees.', indoor: 'Watch from a window or balcony and log 3 birds.', logTag: '#birding', logTarget: 1 },
        { id: 'bs-b2', title: 'Match beak shapes to diets', outdoor: 'Observe how a local bird eats seeds, bugs, or crumbs.', indoor: 'Sketch 3 beak shapes (seed-cracker, raptor hook, long probe).' }
      ],
      silver: [
        { id: 'bs-s1', title: 'Identify 2 bird calls by ear', outdoor: 'Listen quietly for 3 minutes outside.', indoor: 'Listen to recordings of 2 local birds and mimic their rhythm.' },
        { id: 'bs-s2', title: 'Log birds on 2 different days', outdoor: 'Record sightings in your Field Logbook.', indoor: 'Track window sightings across 2 days in your Field Logbook.', logTag: '#birding', logTarget: 2 }
      ],
      gold: [
        { id: 'bs-g1', title: 'Build a simple bird helper', outdoor: 'Hang a pinecone-and-seed feeder or fresh water dish.', indoor: 'Make window-safe decals so birds don’t bump into glass.' },
        { id: 'bs-g2', title: 'Reach 5+ total species in your Life List', outdoor: 'Add new park or neighborhood species.', indoor: 'Compile a mini illustrated guide of 5 local birds.', logTag: '#birding', logTarget: 3 }
      ],
      quiz: [
        { question: 'What is a thick, cone-shaped beak best for?', options: ['Catching fish', 'Cracking seeds', 'Sipping nectar'], answerIndex: 1, explanation: 'Cardinals, finches, and sparrows use stout cone beaks to crack seeds.' },
        { question: 'Where can city scouts spot birds of prey like hawks?', options: ['Nowhere in cities', 'Perched on tall buildings, poles, and park trees', 'Only underground'], answerIndex: 1, explanation: 'Red-tailed hawks and falcons thrive on tall city ledges and parks.' },
        { question: 'What helps you see more birds outdoors?', options: ['Moving quietly and pausing to listen', 'Running and clapping', 'Shining a bright light'], answerIndex: 0, explanation: 'Staying calm and listening reveals birds hidden in branches.' }
      ]
    }),

    makeBadge({
      id: 'track-bug-detective',
      name: 'Track & Bug Detective',
      trackId: 'wildlife-nature',
      shape: 'diamond',
      iconId: 'paw',
      difficulty: 'quick',
      isCore: false,
      tags: ['#nature'],
      summary: 'Mud prints, chewed leaves, and tiny insects tell the secret story of local wildlife.',
      tips: [
        'Insects have 6 legs and 3 body parts; spiders have 8 legs and 2 body parts.',
        'Look gently—never crush or handle stinging or unknown bugs.'
      ],
      bronze: [
        { id: 'tb-b1', title: 'Find 3 signs of small wildlife', outdoor: 'Look for tracks, spiderwebs, ant trails, or nibbled leaves.', indoor: 'Inspect a potted plant, windowsill, or field guide for 3 bug types.', logTag: '#nature', logTarget: 1 },
        { id: 'tb-b2', title: 'Compare dog vs. cat tracks', outdoor: 'Spot pet tracks in dirt or snow.', indoor: 'Draw why dog prints show claw marks while cat prints usually don’t.' }
      ],
      silver: [
        { id: 'tb-s1', title: 'Observe pollinators at work', outdoor: 'Watch a bee, butterfly, or beetle on flowers from a safe distance.', indoor: 'List 3 foods humans eat thanks to pollinators.' },
        { id: 'tb-s2', title: 'Sketch a bug with labels', outdoor: 'Draw an insect you spotted outdoors.', indoor: 'Draw an ant or beetle labeling head, thorax, abdomen, and 6 legs.' }
      ],
      gold: [
        { id: 'tb-g1', title: 'Create a Track ID Detective Card', outdoor: 'Photograph or sketch 3 tracks (squirrel, bird, dog, raccoon).', indoor: 'Make 4 flashcards matching animals to their footprint shapes.' },
        { id: 'tb-g2', title: 'Complete a 10-minute Micro-Safari', outdoor: 'Examine a 3-foot patch of grass or tree bark.', indoor: 'Examine a houseplant leaf or backyard photo closely and log 5 details.', logTag: '#nature', logTarget: 2 }
      ],
      quiz: [
        { question: 'How many legs does every true insect have?', options: ['4', '6', '8'], answerIndex: 1, explanation: 'All insects have 6 legs; spiders and ticks have 8.' },
        { question: 'Why do cat footprints usually lack claw marks?', options: ['Cats have retractable claws', 'Cats have no claws', 'Cats walk on heels'], answerIndex: 0, explanation: 'Cats tuck their claws in while walking to keep them sharp.' },
        { question: 'Why are bugs like ants and beetles important?', options: ['They aren’t', 'They recycle leaves, aerate soil, and feed birds', 'They make rain'], answerIndex: 1, explanation: 'Insects are essential decomposers and pollinators in every ecosystem.' }
      ]
    }),

    makeBadge({
      id: 'night-sky-stars',
      name: 'Night Sky & Stars',
      trackId: 'wildlife-nature',
      shape: 'hexagon',
      iconId: 'stars',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#nature', '#aviation'],
      summary: 'Even from a bright city balcony, the Moon, planets, and bold constellations shine.',
      tips: [
        'Give your eyes 10–15 minutes away from bright screens to adjust to darkness.',
        'The Big Dipper’s two front cup stars point straight to Polaris, the North Star.'
      ],
      bronze: [
        { id: 'ns-b1', title: 'Track the Moon’s shape', outdoor: 'Look at the Moon tonight and name its phase.', indoor: 'View the Moon from a window or astronomy app and sketch its phase.' },
        { id: 'ns-b2', title: 'Find the Big Dipper or Orion', outdoor: 'Locate one major constellation in the night sky.', indoor: 'Build a constellation map with dots on dark paper.' }
      ],
      silver: [
        { id: 'ns-s1', title: 'Find Polaris using pointer stars', outdoor: 'Trace from the Big Dipper’s front edge to the North Star.', indoor: 'Draw the Big Dipper and Polaris pointer line from memory.' },
        { id: 'ns-s2', title: 'Spot a planet vs. a star', outdoor: 'Notice how planets shine steadily while stars twinkle.', indoor: 'List 2 planets currently visible in the evening sky.' }
      ],
      gold: [
        { id: 'ns-g1', title: 'Make a pinhole constellation viewer', outdoor: 'Test your viewer under twilight.', indoor: 'Poke a constellation pattern in a paper cup/tube and shine a flashlight through.' },
        { id: 'ns-g2', title: 'Learn about light pollution', outdoor: 'Compare how many stars you see near streetlights vs. shade.', indoor: 'Write 2 ways shielded outdoor lamps help night skies and migrating birds.' }
      ],
      quiz: [
        { question: 'Which star stays nearly fixed over the North Pole?', options: ['Sirius', 'Polaris (North Star)', 'Betelgeuse'], answerIndex: 1, explanation: 'Polaris sits almost directly above Earth’s rotational north axis.' },
        { question: 'How can you often tell a bright planet from a star?', options: ['Planets usually shine with a steady light instead of twinkling', 'Planets blink green', 'Planets only appear at noon'], answerIndex: 0, explanation: 'Planets are closer and appear as tiny disks, so Earth’s air makes them twinkle less.' },
        { question: 'What causes the Moon’s phases?', options: ['Clouds covering it', 'Our changing angle viewing the sunlit half of the Moon', 'Earth’s shadow every night'], answerIndex: 1, explanation: 'As the Moon orbits Earth, we see different fractions of its sunlit side.' }
      ]
    }),

    makeBadge({
      id: 'plant-tree-id',
      name: 'Plant & Tree ID',
      trackId: 'wildlife-nature',
      shape: 'shield',
      iconId: 'tree',
      difficulty: 'quick',
      isCore: false,
      tags: ['#nature'],
      summary: 'Leaves, bark, and needles reveal the names and stories of the trees around you.',
      tips: [
        'Deciduous trees drop leaves in autumn; evergreens (conifers) keep needles year-round.',
        'Remember "Leaves of three, let it be" to avoid poison ivy.'
      ],
      bronze: [
        { id: 'pt-b1', title: 'Identify 3 local trees or plants', outdoor: 'Find an oak, maple, pine, or street tree near you.', indoor: 'Identify 3 houseplants, herbs, or neighborhood trees from a window.', logTag: '#nature', logTarget: 1 },
        { id: 'pt-b2', title: 'Make a leaf or bark rubbing', outdoor: 'Place paper on a fallen leaf or tree bark and rub with a crayon/pencil.', indoor: 'Do a rubbing of a houseplant leaf or sketch 3 leaf shapes (lobed, toothed, needle).' }
      ],
      silver: [
        { id: 'pt-s1', title: 'Learn "Leaves of three, let it be"', outdoor: 'Review photos of poison ivy/oak before hiking.', indoor: 'Draw a quick "Safe vs. Avoid" plant reminder card.' },
        { id: 'pt-s2', title: 'Sprout a seed indoors', outdoor: 'Plant a seed in a yard pot.', indoor: 'Sprout a dry bean or herb seed in a damp paper towel cup.' }
      ],
      gold: [
        { id: 'pt-g1', title: 'Measure a tree’s age or height', outdoor: 'Count rings on a cut stump or estimate a tree’s height with a stick.', indoor: 'Explain what wide vs. narrow tree rings tell scientists about rainfall.' },
        { id: 'pt-g2', title: 'Care for a plant for 1 week', outdoor: 'Water and monitor a garden or street tree.', indoor: 'Care for a windowsill sprout or houseplant for 7 days.' }
      ],
      quiz: [
        { question: 'What does "Leaves of three, let it be" warn about?', options: ['Maple trees', 'Poison ivy and poison oak', 'Pine needles'], answerIndex: 1, explanation: 'Poison ivy grows in clusters of three leaflets and causes an itchy rash.' },
        { question: 'What is the main difference between conifers and deciduous trees?', options: ['Conifers usually have needles and cones; deciduous trees drop broad leaves', 'Conifers have no roots', 'Deciduous trees only grow indoors'], answerIndex: 0, explanation: 'Most conifers stay green year-round with needles and cones.' },
        { question: 'What does each ring in a tree trunk roughly represent?', options: ['One week', 'One year of growth', 'One decade'], answerIndex: 1, explanation: 'Trees typically add one growth ring per year.' }
      ]
    }),

    // ==================== 4. AVIATION & SPACE ====================
    makeBadge({
      id: 'plane-spotter',
      name: 'Plane Spotter',
      trackId: 'aviation-space',
      shape: 'banner',
      iconId: 'plane',
      difficulty: 'quick',
      isCore: false,
      tags: ['#aviation'],
      summary: 'Learn to read wing shapes, engines, and flight paths of aircraft overhead.',
      tips: [
        'Red navigation lights sit on the left (port) wingtip; green sits on the right (starboard).',
        'Contrails are ice-crystal clouds formed by warm jet exhaust meeting freezing high air.'
      ],
      bronze: [
        { id: 'ps-b1', title: 'Spot 3 aircraft in the sky', outdoor: 'Watch for airliners, helicopters, or small prop planes.', indoor: 'Watch from a window or live flight tracker map and log 3 flights.', logTag: '#aviation', logTarget: 1 },
        { id: 'ps-b2', title: 'Label 5 main parts of an airplane', outdoor: 'Point out wings, tail, fuselage, and engines on a plane.', indoor: 'Sketch a plane labeling fuselage, wings, rudder, elevator, and ailerons.' }
      ],
      silver: [
        { id: 'ps-s1', title: 'Tell prop planes vs. jets apart', outdoor: 'Compare the sound and altitude of props and jets.', indoor: 'List 2 differences between turboprop and turbofan jet engines.' },
        { id: 'ps-s2', title: 'Learn phonetic alphabet basics', outdoor: 'Spell your scout name aloud in NATO phonetics.', indoor: 'Write your scout username using Alpha, Bravo, Charlie codes.' }
      ],
      gold: [
        { id: 'ps-g1', title: 'Track a flight’s route and altitude', outdoor: 'Note direction of travel and contrails.', indoor: 'Look up a flight’s origin, destination, aircraft model, and cruising altitude.', logTag: '#aviation', logTarget: 2 },
        { id: 'ps-g2', title: 'Explain red/green wingtip lights', outdoor: 'Spot navigation lights at dusk.', indoor: 'Draw which way an aircraft is flying when you see red on the left.' }
      ],
      quiz: [
        { question: 'Which color light is on an airplane’s LEFT wingtip?', options: ['Green', 'Red', 'Blue'], answerIndex: 1, explanation: 'Red is Port (left) and Green is Starboard (right), just like ships.' },
        { question: 'What control surface on the tail steers the nose left or right?', options: ['Rudder', 'Landing gear', 'Flaps'], answerIndex: 0, explanation: 'The vertical tail rudder controls yaw (left/right nose movement).' },
        { question: 'What are white contrails behind high jets made of?', options: ['Smoke', 'Frozen water vapor (ice crystals)', 'Paint'], answerIndex: 1, explanation: 'Hot humid jet exhaust freezes instantly into ice crystals high up.' }
      ]
    }),

    makeBadge({
      id: 'aerodynamics-gliders',
      name: 'Aerodynamics & Gliders',
      trackId: 'aviation-space',
      shape: 'diamond',
      iconId: 'glider',
      difficulty: 'quick',
      isCore: false,
      tags: ['#aviation', '#maker'],
      summary: 'Master the four forces of flight—lift, weight, thrust, and drag—with your own gliders.',
      tips: [
        'Small upward bends at the back edge of wings (elevons) stop a glider from nosediving.',
        'Smooth, symmetrical folds fly much straighter than crumpled ones.'
      ],
      bronze: [
        { id: 'ag-b1', title: 'Build & test 2 paper glider designs', outdoor: 'Fly a dart glider and a wide-wing glider in a park or yard.', indoor: 'Test both gliders down a hallway and measure which goes farther.', logTag: '#aviation', logTarget: 1 },
        { id: 'ag-b2', title: 'Name the 4 Forces of Flight', outdoor: 'Feel lift and drag holding a cardboard wing in a breeze.', indoor: 'Draw an airplane with arrows for Lift, Weight, Thrust, and Drag.' }
      ],
      silver: [
        { id: 'ag-s1', title: 'Tune wing flaps for loops & straight flight', outdoor: 'Adjust elevons to make a smooth glide.', indoor: 'Experiment with up-bent and down-bent tail edges and log results.' },
        { id: 'ag-s2', title: 'Add a paperclip nose weight test', outdoor: 'Compare flight distance with 0, 1, and 2 paperclips.', indoor: 'Run 3 timed indoor flights testing center of gravity.' }
      ],
      gold: [
        { id: 'ag-g1', title: 'Engineer a straw-and-hoop glider', outdoor: 'Launch a hoop glider across an open lawn.', indoor: 'Build a drinking-straw + two-paper-loop glider and fly it 15+ feet.' },
        { id: 'ag-g2', title: 'Beat your personal distance record', outdoor: 'Log your longest measured glide.', indoor: 'Host a mini hallway glider challenge and log the winning design.', logTag: '#aviation', logTarget: 2 }
      ],
      quiz: [
        { question: 'Which force pulls an airplane upward against gravity?', options: ['Drag', 'Lift', 'Weight'], answerIndex: 1, explanation: 'Air moving over curved wings generates upward Lift.' },
        { question: 'What force slows an airplane down as it pushes through air?', options: ['Drag', 'Thrust', 'Lift'], answerIndex: 0, explanation: 'Drag is air resistance opposing forward motion.' },
        { question: 'If a paper plane keeps diving straight into the floor, what helps?', options: ['Bend the back edges of the wings slightly UP', 'Tear off the wings', 'Throw straight down'], answerIndex: 0, explanation: 'Slightly upward trailing edges push the tail down and lift the nose.' }
      ]
    }),

    makeBadge({
      id: 'rocketry',
      name: 'Rocketry',
      trackId: 'aviation-space',
      shape: 'shield',
      iconId: 'rocket',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#aviation', '#maker'],
      summary: 'Explore Newton’s Third Law, stability fins, and safe launch countdowns.',
      tips: [
        'For every action, there is an equal and opposite reaction—exhaust pushes down, rocket goes up!',
        'Fins keep the center of pressure behind the center of gravity so rockets fly straight.'
      ],
      bronze: [
        { id: 'rk-b1', title: 'Build a safe straw rocket', outdoor: 'Launch a paper straw rocket across a yard.', indoor: 'Wrap a paper tube around a straw, add a nose cone & 3 fins, and blow to launch.', logTag: '#aviation', logTarget: 1 },
        { id: 'rk-b2', title: 'Label 4 rocket stages/parts', outdoor: 'Identify nose cone, body tube, fins, and recovery chute.', indoor: 'Sketch a rocket showing payload, fuel tanks, engine, and fins.' }
      ],
      silver: [
        { id: 'rk-s1', title: 'Test 3 vs. 4 fin stability', outdoor: 'Compare straightness of two launches.', indoor: 'Test a straw rocket with 0 fins vs. 3 fins and note the difference.' },
        { id: 'rk-s2', title: 'Design a parachute recovery test', outdoor: 'Drop a napkin/string parachute from a safe height.', indoor: 'Build a coffee-filter or tissue parachute carrying a paperclip astronaut.' }
      ],
      gold: [
        { id: 'rk-g1', title: 'Run a balloon-on-a-string rocket', outdoor: 'Stretch string across a porch or yard.', indoor: 'Tape a balloon to a straw on a taut hallway string to prove Newton’s 3rd Law.', logTag: '#maker', logTarget: 1 },
        { id: 'rk-g2', title: 'Plan a Mars or Moon Mission Patch', outdoor: 'Name your crew and target landing site.', indoor: 'Sketch a mission patch with your rocket name, goal, and crew motto.' }
      ],
      quiz: [
        { question: 'Which law of motion explains why rockets lift off?', options: ['Newton’s Third Law (Action-Reaction)', 'Law of Buoyancy', 'Ohm’s Law'], answerIndex: 0, explanation: 'Pushing exhaust gases downward pushes the rocket upward with equal force.' },
        { question: 'What is the main job of fins on a rocket?', options: ['Hold fuel', 'Keep the rocket flying straight and stable', 'Make it louder'], answerIndex: 1, explanation: 'Fins add aerodynamic stability so the rocket doesn’t tumble.' },
        { question: 'Why do model rockets carry parachutes or streamers?', options: ['To go faster', 'To slow down for a safe, reusable landing', 'For extra weight'], answerIndex: 1, explanation: 'Recovery systems protect people on the ground and keep the rocket intact.' }
      ]
    }),

    makeBadge({
      id: 'weather-wind',
      name: 'Weather & Wind',
      trackId: 'aviation-space',
      shape: 'circle',
      iconId: 'wind',
      difficulty: 'quick',
      isCore: false,
      tags: ['#aviation', '#nature'],
      summary: 'Pilots and scouts alike read wind direction, air pressure, and temperature shifts.',
      tips: [
        'Wind is named for the direction it comes FROM—a North wind blows from North to South.',
        'Warm air rises and cool air sinks, creating breezes and thermals.'
      ],
      bronze: [
        { id: 'ww-b1', title: 'Estimate wind using the Beaufort clues', outdoor: 'Watch flags, leaves, or trees to rate calm, breezy, or windy.', indoor: 'Look out a window at trees/flags and rate today’s wind speed.' },
        { id: 'ww-b2', title: 'Make a simple wind streamer', outdoor: 'Tie a ribbon to a stick to see wind direction.', indoor: 'Test a paper-strip wind detector near a fan or open window.' }
      ],
      silver: [
        { id: 'ww-s1', title: 'Build a cup anemometer or wind vane', outdoor: 'Test your vane outside in a breeze.', indoor: 'Craft a cardboard arrow wind vane on a pencil eraser and test with a fan.' },
        { id: 'ww-s2', title: 'Learn why planes take off INTO the wind', outdoor: 'Test throwing a glider into vs. with a gentle breeze.', indoor: 'Explain how headwinds give wings extra airflow for shorter takeoffs.' }
      ],
      gold: [
        { id: 'ww-g1', title: 'Keep a 3-day Pilot Weather Brief', outdoor: 'Log wind, visibility, and clouds daily.', indoor: 'Log daily high/low temp, wind, and sky conditions in your Logbook.', logTag: '#aviation', logTarget: 2 },
        { id: 'ww-g2', title: 'Understand severe weather alerts', outdoor: 'Know the difference between a Weather Watch and Warning.', indoor: 'Explain Watch vs. Warning and your home’s safe storm spot.' }
      ],
      quiz: [
        { question: 'A "West wind" is blowing:', options: ['From the West toward the East', 'From the East toward the West', 'Straight up'], answerIndex: 0, explanation: 'Winds are always named after the direction they blow FROM.' },
        { question: 'What is the difference between a Weather Watch and a Warning?', options: ['They mean the same thing', 'Watch means conditions are possible; Warning means it is happening or imminent', 'Warning is less urgent'], answerIndex: 1, explanation: 'A Warning means take action right away; a Watch means stay alert.' },
        { question: 'Why do airplanes prefer taking off into a headwind?', options: ['More airflow over the wings creates lift sooner', 'It slows the engines', 'It looks cooler'], answerIndex: 0, explanation: 'Headwinds boost airspeed over the wings so the plane lifts off in less runway.' }
      ]
    }),

    // ==================== 5. STEM & MAKER ====================
    makeBadge({
      id: 'junior-coder',
      name: 'Junior Coder',
      trackId: 'stem-maker',
      shape: 'hexagon',
      iconId: 'code',
      difficulty: 'quick',
      isCore: false,
      tags: ['#coding', '#maker'],
      summary: 'Coding is giving clear step-by-step instructions to solve problems and build games.',
      tips: [
        'Bugs aren’t failures—every pro engineer debugs step by step.',
        'Loops save time whenever a computer repeats an action.'
      ],
      bronze: [
        { id: 'jc-b1', title: 'Write an everyday algorithm', outdoor: 'Give step-by-step robot instructions to walk around a yard obstacle.', indoor: 'Write exact step-by-step instructions for making a peanut-butter or jam sandwich.', logTag: '#coding', logTarget: 1 },
        { id: 'jc-b2', title: 'Build a simple Scratch, Blockly, or JS snippet', outdoor: 'Plan a mini game idea in a notebook.', indoor: 'Make a sprite move or print a message using loops in any coding tool.' }
      ],
      silver: [
        { id: 'jc-s1', title: 'Use an IF/ELSE condition', outdoor: 'Play "If clap once, jump; else freeze" with friends.', indoor: 'Add a score check or IF/ELSE decision to a mini program.', logTag: '#coding', logTarget: 2 },
        { id: 'jc-s2', title: 'Debug a broken sequence', outdoor: 'Fix a mixed-up treasure map sequence.', indoor: 'Find and fix at least one bug in a code project or puzzle.' }
      ],
      gold: [
        { id: 'jc-g1', title: 'Build a mini interactive project', outdoor: 'Design a digital trail checklist concept.', indoor: 'Create a clickable quiz, animation, or tiny game and demo it to family.', logTag: '#coding', logTarget: 3 },
        { id: 'jc-g2', title: 'Practice digital citizenship & safety', outdoor: 'Remember never to share personal info online.', indoor: 'List 3 golden rules for staying safe and kind online.' }
      ],
      quiz: [
        { question: 'What is a "loop" in coding?', options: ['A mistake', 'A block that repeats instructions automatically', 'A computer screen'], answerIndex: 1, explanation: 'Loops repeat actions without rewriting the same lines over and over.' },
        { question: 'What does "debugging" mean?', options: ['Finding and fixing errors in your code', 'Cleaning the keyboard', 'Deleting the whole project'], answerIndex: 0, explanation: 'Debugging is testing and correcting mistakes in logic or syntax.' },
        { question: 'What does an IF/ELSE statement do?', options: ['Shuts down the PC', 'Makes a decision based on whether a condition is true or false', 'Draws a circle'], answerIndex: 1, explanation: 'Conditionals let programs react differently to different inputs.' }
      ]
    }),

    makeBadge({
      id: 'circuits-electronics',
      name: 'Circuits & Electronics',
      trackId: 'stem-maker',
      shape: 'diamond',
      iconId: 'circuit',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#maker', '#coding'],
      summary: 'Electricity flows in complete loops—powering flashlights, radios, and robots.',
      tips: [
        'Only experiment with low-voltage batteries (like AA or coin cells)—never wall outlets!',
        'Conductors (like copper & foil) let current flow; insulators (like plastic & wood) block it.'
      ],
      bronze: [
        { id: 'ce-b1', title: 'Learn conductors vs. insulators', outdoor: 'Find 3 insulators and 3 conductors around a porch or garage.', indoor: 'Sort 6 safe household items (spoon, wood pencil, foil, eraser) into conductors vs. insulators.' },
        { id: 'ce-b2', title: 'Trace a flashlight circuit', outdoor: 'Inspect how batteries sit inside a camp flashlight.', indoor: 'Draw a closed circuit with battery, switch, wires, and bulb/LED.' }
      ],
      silver: [
        { id: 'ce-s1', title: 'Build a safe battery circuit', outdoor: 'Test a camp lantern or solar garden light.', indoor: 'Build a circuit with a kit, foil/tape + coin cell + LED, or online simulator.', logTag: '#maker', logTarget: 1 },
        { id: 'ce-s2', title: 'Understand switches (Open vs. Closed)', outdoor: 'Test a flashlight switch.', indoor: 'Make a simple paperclip-and-foil switch or draw open vs. closed circuits.' }
      ],
      gold: [
        { id: 'ce-g1', title: 'Compare Series vs. Parallel circuits', outdoor: 'Notice why one burnt house bulb doesn’t turn off the whole room.', indoor: 'Draw both a series and parallel circuit with 2 bulbs and explain the difference.' },
        { id: 'ce-g2', title: 'Build a paper-circuit greeting card', outdoor: 'Design a glowing campfire badge card.', indoor: 'Create a light-up card or simulated LED traffic light.', logTag: '#maker', logTarget: 2 }
      ],
      quiz: [
        { question: 'For electricity to light a bulb, the circuit must be:', options: ['Open (broken)', 'Closed (a complete loop)', 'Wet'], answerIndex: 1, explanation: 'Current needs an unbroken path from one battery terminal back to the other.' },
        { question: 'Which material is a good electrical conductor?', options: ['Rubber', 'Copper wire', 'Dry wood'], answerIndex: 1, explanation: 'Metals like copper allow electrons to flow easily.' },
        { question: 'Which power source is safe for kid circuit projects?', options: ['Wall outlet', 'Low-voltage AA/9V/coin batteries', 'Car battery'], answerIndex: 1, explanation: 'Never experiment with wall outlets; stick to safe low-voltage batteries.' }
      ]
    }),

    makeBadge({
      id: 'maker-woodworking',
      name: '3D & Woodworking Maker',
      trackId: 'stem-maker',
      shape: 'shield',
      iconId: 'maker',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#maker'],
      summary: 'Measure twice, build once—turn cardboard, wood, or 3D blocks into useful creations.',
      tips: [
        'Always wear safety glasses when hammering, sanding, or cutting.',
        'Triangles are the strongest shape for bridges and structures.'
      ],
      bronze: [
        { id: 'mw-b1', title: 'Sketch a blueprint with measurements', outdoor: 'Measure a birdhouse or planter space.', indoor: 'Measure and draw a 3-view blueprint for a desk organizer or phone stand.', logTag: '#maker', logTarget: 1 },
        { id: 'mw-b2', title: 'Build a strong cardboard or block bridge', outdoor: 'Test a stick bridge over a small trench.', indoor: 'Build a paper/cardboard bridge that holds at least 2 books.' }
      ],
      silver: [
        { id: 'mw-s1', title: 'Create a functional build', outdoor: 'Assemble a simple wood kit or garden marker with adult help.', indoor: 'Build a cardboard organizer, LEGO contraption, or Tinkercad 3D model.', logTag: '#maker', logTarget: 2 },
        { id: 'mw-s2', title: 'Practice sanding & finishing neatly', outdoor: 'Sand a rough wood block smooth with the grain.', indoor: 'Trim, reinforce, and decorate your prototype cleanly.' }
      ],
      gold: [
        { id: 'mw-g1', title: 'Improve Version 1 into Version 2', outdoor: 'Test your build outdoors and fix a weak joint.', indoor: 'Stress-test your build, spot one flaw, and redesign it stronger.' },
        { id: 'mw-g2', title: 'Share a Maker Showcase', outdoor: 'Show your project to family or neighbors.', indoor: 'Log your build story and what you’d build next in your Field Logbook.' }
      ],
      quiz: [
        { question: 'What does "Measure twice, cut once" prevent?', options: ['Wasting materials from measurement mistakes', 'Using a ruler', 'Sanding wood'], answerIndex: 0, explanation: 'Double-checking dimensions saves time and avoids ruined pieces.' },
        { question: 'Which geometric shape adds the most rigidity to bridges and frames?', options: ['Triangle', 'Loose square', 'Oval'], answerIndex: 0, explanation: 'Triangles distribute force evenly without collapsing sideways.' },
        { question: 'When sanding wood, which direction should you sand?', options: ['In wild circles', 'With the wood grain', 'Only on corners'], answerIndex: 1, explanation: 'Sanding along the grain gives a smooth finish without cross-scratches.' }
      ]
    }),

    makeBadge({
      id: 'secret-codes-radio',
      name: 'Secret Codes & Radio',
      trackId: 'stem-maker',
      shape: 'circle',
      iconId: 'radio',
      difficulty: 'quick',
      isCore: false,
      tags: ['#coding', '#maker'],
      summary: 'From Morse code flashlights to Caesar ciphers, scouts communicate clearly across distance.',
      tips: [
        'S-O-S in Morse code is three short dots, three long dashes, three short dots (... --- ...).',
        'On walkie-talkies, say "Over" when you finish speaking so the other person knows to reply.'
      ],
      bronze: [
        { id: 'sc-b1', title: 'Learn and tap out SOS in Morse', outdoor: 'Flash SOS with a flashlight at dusk.', indoor: 'Tap or flash "... --- ..." accurately 3 times.' },
        { id: 'sc-b2', title: 'Write a Caesar Shift secret message', outdoor: 'Leave a coded trail note for family.', indoor: 'Shift each letter by +3 to encode your scout username and decode a reply.', logTag: '#coding', logTarget: 1 }
      ],
      silver: [
        { id: 'sc-s1', title: 'Practice walkie-talkie etiquette', outdoor: 'Test two-way radios across a park or yard.', indoor: 'Role-play a clean radio call using "Copy", "Over", and "Out".' },
        { id: 'sc-s2', title: 'Build a paper cipher wheel', outdoor: 'Use your wheel to send a camp clue.', indoor: 'Cut two concentric alphabet circles to make a spinning decoder wheel.' }
      ],
      gold: [
        { id: 'sc-g1', title: 'Send a 5-word Morse message', outdoor: 'Signal a short word across a yard with a flashlight.', indoor: 'Write and tap a 5-word Morse message for someone to decode.' },
        { id: 'sc-g2', title: 'Invent your own Scout Code', outdoor: 'Create trail symbol markers using twigs or chalk.', indoor: 'Design a custom symbol alphabet and encode a secret Den motto.' }
      ],
      quiz: [
        { question: 'What is the universal Morse Code distress signal?', options: ['... --- ... (SOS)', '--- ... ---', '. . .'], answerIndex: 0, explanation: 'Three dots, three dashes, three dots is recognized worldwide as SOS.' },
        { question: 'On a two-way radio, what does "Over" mean?', options: ['Conversation is completely finished', 'I am done talking, your turn to reply', 'Turn off the radio'], answerIndex: 1, explanation: '"Over" invites a reply; "Out" means the conversation is ended.' },
        { question: 'In a Caesar cipher (+1 shift), what does "CAT" become?', options: ['DBU', 'BZS', 'DOG'], answerIndex: 0, explanation: 'C→D, A→B, T→U shifts every letter forward by one.' }
      ]
    }),

    // ==================== 6. FITNESS & GRIT ====================
    makeBadge({
      id: 'trail-biker',
      name: 'Trail Biker',
      trackId: 'fitness-grit',
      shape: 'circle',
      iconId: 'bike',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#biking', '#fitness'],
      summary: 'Two wheels, a snug helmet, and the ABC Quick Check unlock miles of adventure.',
      tips: [
        'ABC Quick Check: Air in tires, Brakes work, Chain is clean and tight.',
        'Helmet rule: 2 fingers above eyebrows, V-straps around ears, 1 finger under chin.'
      ],
      bronze: [
        { id: 'tbk-b1', title: 'Do the ABC Bike Quick Check', outdoor: 'Inspect Air, Brakes, and Chain on your bike or scooter.', indoor: 'Draw and explain the ABC Quick Check and 2-V-1 helmet fit rule.' },
        { id: 'tbk-b2', title: 'Log a 15-minute ride or cardio session', outdoor: 'Ride a bike or scooter safely on a path or sidewalk.', indoor: 'Do 15 minutes of stationary biking or indoor cycling-crank cardio.', logTag: '#biking', logTarget: 1 }
      ],
      silver: [
        { id: 'tbk-s1', title: 'Master all 3 hand signals', outdoor: 'Practice left, right, and stop signals while rolling slowly.', indoor: 'Demonstrate left turn, right turn, and stop hand signals clearly.' },
        { id: 'tbk-s2', title: 'Log 2 biking adventures', outdoor: 'Track distance or minutes in your Field Logbook.', indoor: 'Log 2 fitness/cycling workouts in your Field Logbook.', logTag: '#biking', logTarget: 2 }
      ],
      gold: [
        { id: 'tbk-g1', title: 'Learn basic tire & chain care', outdoor: 'Check tire PSI printed on the sidewall with an adult.', indoor: 'Explain how to pump a tire and why chains need light oil, not mud.' },
        { id: 'tbk-g2', title: 'Complete a 3-ride Grit Streak', outdoor: 'Log 3 separate rides in your Field Logbook.', indoor: 'Log 3 cardio/bike rides in your Field Logbook.', logTag: '#biking', logTarget: 3 }
      ],
      quiz: [
        { question: 'What does ABC stand for in the bike pre-ride check?', options: ['Air, Brakes, Chain', 'Always Be Careful', 'Axle, Bell, Cap'], answerIndex: 0, explanation: 'Checking Air, Brakes, and Chain before riding prevents most mishaps.' },
        { question: 'How should a bike helmet sit on your head?', options: ['Tilted back on your neck', 'Level, about 2 fingers above your eyebrows', 'Unbuckled'], answerIndex: 1, explanation: 'A level helmet protects your forehead in a fall.' },
        { question: 'Which side of the road do bikes ride on?', options: ['With traffic on the right side', 'Against traffic on the left', 'Down the middle'], answerIndex: 0, explanation: 'Bicycles follow vehicle rules and ride in the same direction as traffic.' }
      ]
    }),

    makeBadge({
      id: 'morning-athlete',
      name: 'Morning Athlete',
      trackId: 'fitness-grit',
      shape: 'banner',
      iconId: 'fitness',
      difficulty: 'quick',
      isCore: true,
      tags: ['#fitness'],
      summary: 'Strong trails start with daily movement, smart warm-ups, and steady grit.',
      tips: [
        'Warm up with light movement before stretching cold muscles.',
        'Consistency beats intensity—10 minutes every day builds real strength.'
      ],
      bronze: [
        { id: 'ma-b1', title: 'Complete a 10-minute Scout Circuit', outdoor: 'Run, jump, and stretch in a yard or park.', indoor: 'Do jumping jacks, squats, push-ups, and stretches in your living room.', logTag: '#fitness', logTarget: 1 },
        { id: 'ma-b2', title: 'Find your resting vs. active pulse', outdoor: 'Check your wrist/neck pulse before and after a short jog.', indoor: 'Count your 15-second heartbeat before and after 30 jumping jacks.' }
      ],
      silver: [
        { id: 'ma-s1', title: 'Log 3 fitness days', outdoor: 'Walk, run, swim, or play sports 3 times.', indoor: 'Log 3 indoor workouts or stretch routines in your Field Logbook.', logTag: '#fitness', logTarget: 3 },
        { id: 'ma-s2', title: 'Master 3 dynamic warm-up moves', outdoor: 'Do arm circles, high knees, and lunges before play.', indoor: 'Lead a 3-minute warm-up for your family indoors.' }
      ],
      gold: [
        { id: 'ma-g1', title: 'Set and beat a 1-week personal goal', outdoor: 'Improve your mile walk/run time or jump-rope count.', indoor: 'Improve your plank hold or push-up count over 7 days.' },
        { id: 'ma-g2', title: 'Reach 5 logged fitness sessions', outdoor: 'Keep your active streak rolling.', indoor: 'Log 5 total #fitness entries in your Field Logbook.', logTag: '#fitness', logTarget: 5 }
      ],
      quiz: [
        { question: 'Why warm up before exercising hard?', options: ['To get tired first', 'To raise blood flow and prepare muscles and joints safely', 'To skip water'], answerIndex: 1, explanation: 'Warming up increases blood flow and lowers injury risk.' },
        { question: 'What happens to your heart rate during active exercise?', options: ['It speeds up to pump more oxygen to muscles', 'It stops', 'It slows way down'], answerIndex: 0, explanation: 'Working muscles need more oxygen, so your heart beats faster.' },
        { question: 'What helps muscles recover after a workout?', options: ['Water, stretching, and good sleep', 'Staying up all night', 'Skipping meals'], answerIndex: 0, explanation: 'Hydration, gentle cooldown, and rest rebuild muscles stronger.' }
      ]
    }),

    makeBadge({
      id: 'first-aid-responder',
      name: 'First Aid Responder',
      trackId: 'fitness-grit',
      shape: 'shield',
      iconId: 'firstaid',
      difficulty: 'quick',
      isCore: true,
      tags: ['#fitness', '#service'],
      summary: 'Calm, prepared scouts know how to handle scrapes, blisters, and when to call for help.',
      tips: [
        'First rule of every emergency: Check the scene for safety and get an adult or call 911.',
        'Clean small cuts with mild soap and clean water before applying a bandage.'
      ],
      bronze: [
        { id: 'fa-b1', title: 'Build a pocket mini first-aid kit', outdoor: 'Pack bandages, wipes, and moleskin for your daypack.', indoor: 'Assemble a small zip pouch with bandages, gauze, and antiseptic wipes.' },
        { id: 'fa-b2', title: 'Know how to call 911 clearly', outdoor: 'Know your location/landmark when out at a park.', indoor: 'Practice stating your home address and emergency calmly to an adult.' }
      ],
      silver: [
        { id: 'fa-s1', title: 'Treat a minor scrape or nosebleed', outdoor: 'Review clean-water wash and sterile bandage steps.', indoor: 'Role-play leaning slightly forward and pinching the soft nose for a nosebleed.' },
        { id: 'fa-s2', title: 'Learn R.I.C.E. for sprains', outdoor: 'Know how to support a twisted ankle on a trail.', indoor: 'Explain Rest, Ice, Compression, Elevation to a family member.' }
      ],
      gold: [
        { id: 'fa-g1', title: 'Spot heat exhaustion vs. dehydration', outdoor: 'Check for shade and water breaks on hot outings.', indoor: 'Make a quick emergency card listing signs of heat stress and how to cool down.' },
        { id: 'fa-g2', title: 'Teach 2 first-aid basics', outdoor: 'Review your pack’s first-aid kit with a buddy.', indoor: 'Quiz a family member on emergency numbers and bandage care.' }
      ],
      quiz: [
        { question: 'How should you position your head during a nosebleed?', options: ['Tilt head far back', 'Lean slightly forward and pinch the soft part of the nose', 'Lie flat upside down'], answerIndex: 1, explanation: 'Leaning forward keeps blood from running down your throat.' },
        { question: 'What is the FIRST thing to do at an accident scene?', options: ['Check if the area is safe for you to help', 'Move the injured person immediately', 'Panic'], answerIndex: 0, explanation: 'Scene safety ensures you don’t get injured too.' },
        { question: 'How do you treat a minor burn?', options: ['Put butter on it', 'Run cool (not ice-cold) water over it for 10+ minutes', 'Pop blisters'], answerIndex: 1, explanation: 'Cool running water stops the burn gently without damaging skin.' }
      ]
    }),

    makeBadge({
      id: 'balance-boarder',
      name: 'Balance & Boarder',
      trackId: 'fitness-grit',
      shape: 'diamond',
      iconId: 'board',
      difficulty: 'quick',
      isCore: false,
      tags: ['#fitness', '#biking'],
      summary: 'Core balance powers skateboarding, scooters, climbing, and agile footwork.',
      tips: [
        'Bend your knees slightly and keep your eyes where you want to go—not straight down.',
        'Wrist guards, knee pads, and a helmet let you learn tricks with confidence.'
      ],
      bronze: [
        { id: 'bb-b1', title: 'Hold a 30-second single-leg balance', outdoor: 'Balance on grass or a flat sidewalk (both feet).', indoor: 'Hold a 30-second flamingo balance on each foot without wobbling.', logTag: '#fitness', logTarget: 1 },
        { id: 'bb-b2', title: 'Practice safe stance & falling roll', outdoor: 'Practice athletic knee-bend stance on a board or scooter.', indoor: 'Practice crouching low to protect wrists on a soft rug or mat.' }
      ],
      silver: [
        { id: 'bb-s1', title: 'Complete a heel-to-toe balance beam walk', outdoor: 'Walk a low park curb or log safely.', indoor: 'Tape a 10-foot straight line on the floor and walk it forward and backward.' },
        { id: 'bb-s2', title: 'Practice controlled carving or footwork', outdoor: 'Glide and turn smoothly on a skateboard, scooter, or skates.', indoor: 'Do 20 controlled side-to-side skater hops sticking each landing.' }
      ],
      gold: [
        { id: 'bb-g1', title: 'Master eyes-closed 15-second balance', outdoor: 'Test balance on level ground.', indoor: 'Hold a 15-second one-leg balance with eyes closed (near a wall for safety).' },
        { id: 'bb-g2', title: 'Design a 5-station agility course', outdoor: 'Set up cones or chalk markers outside.', indoor: 'Create a safe hallway pillow/tape agility course and time your run.' }
      ],
      quiz: [
        { question: 'What body position gives you the best balance on a board?', options: ['Stiff locked knees', 'Slightly bent knees with centered weight', 'Leaning far backward'], answerIndex: 1, explanation: 'Bent knees lower your center of gravity and absorb bumps.' },
        { question: 'Where should you look when rolling or walking a narrow line?', options: ['Straight ahead where you want to go', 'Behind you', 'At your shoelaces'], answerIndex: 0, explanation: 'Your body naturally follows your gaze.' },
        { question: 'Which protective gear prevents the most common skating injuries?', options: ['Helmet and wrist guards', 'Sunglasses only', 'Heavy winter coat'], answerIndex: 0, explanation: 'Helmets protect your head and wrist guards protect instinctive fall catches.' }
      ]
    }),

    // ==================== 7. CAMP KITCHEN ====================
    makeBadge({
      id: 'trail-snack-chef',
      name: 'Trail Snack Chef',
      trackId: 'camp-kitchen',
      shape: 'circle',
      iconId: 'snack',
      difficulty: 'quick',
      isCore: false,
      tags: ['#cooking'],
      summary: 'Great explorers fuel up with balanced, packable, no-mess snacks.',
      tips: [
        'Wash hands with warm water and soap for 20 seconds before touching any food.',
        'Combine quick energy (fruit) with lasting energy (nuts, seeds, or whole grains).'
      ],
      bronze: [
        { id: 'ts-b1', title: 'Invent your own GORP Trail Mix', outdoor: 'Pack and taste-test your mix on a walk.', indoor: 'Mix 3–4 ingredients (cereal, pretzels, raisins, seeds) and name your blend.', logTag: '#cooking', logTarget: 1 },
        { id: 'ts-b2', title: 'Read a nutrition label', outdoor: 'Check serving size on a granola bar.', indoor: 'Find serving size, protein, and added sugar on 2 pantry snacks.' }
      ],
      silver: [
        { id: 'ts-s1', title: 'Make a no-cook energy snack', outdoor: 'Pack ants-on-a-log or wrap roll-ups for a picnic.', indoor: 'Prepare apple slices with sunbutter/peanut butter or veggie wraps cleanly.', logTag: '#cooking', logTarget: 2 },
        { id: 'ts-s2', title: 'Clean up your prep station', outdoor: 'Pack out every wrapper.', indoor: 'Wipe counters and wash utensils after making your snack.' }
      ],
      gold: [
        { id: 'ts-g1', title: 'Plan snacks for a full day hike', outdoor: 'Pack snacks for a family outing.', indoor: 'Write a 3-snack menu with allergies considered and zero squished foods.' },
        { id: 'ts-g2', title: 'Create a Trail Recipe Card', outdoor: 'Share your recipe with your Den.', indoor: 'Write out ingredients, steps, and a rating for your signature snack.' }
      ],
      quiz: [
        { question: 'How long should you wash hands before preparing food?', options: ['3 seconds', 'At least 20 seconds with soap', 'Just rinse with water'], answerIndex: 1, explanation: '20 seconds (singing Happy Birthday twice) removes germs effectively.' },
        { question: 'Why include protein or healthy fats in trail snacks?', options: ['They give steady, longer-lasting energy', 'They make snacks melt faster', 'They add extra trash'], answerIndex: 0, explanation: 'Protein and healthy fats prevent quick sugar crashes on long trails.' },
        { question: 'What does GORP stand for in classic scouting?', options: ['Good Ol’ Raisins & Peanuts', 'Green Oranges & Red Peppers', 'Giant Outdoor Rice Pot'], answerIndex: 0, explanation: 'GORP is the classic hiker trail mix—easily made nut-free with seeds too!' }
      ]
    }),

    makeBadge({
      id: 'breakfast-pro',
      name: 'Breakfast Pro',
      trackId: 'camp-kitchen',
      shape: 'banner',
      iconId: 'skillet',
      difficulty: 'weekend',
      isCore: false,
      tags: ['#cooking'],
      summary: 'A hearty breakfast powers every morning expedition—in a kitchen or at camp.',
      tips: [
        'Turn pot and pan handles inward so nobody accidentally bumps them.',
        'Measure ingredients before turning on heat ("mise en place").'
      ],
      bronze: [
        { id: 'bp-b1', title: 'Prepare a balanced cold breakfast', outdoor: 'Serve camp oatmeal or fruit-and-yogurt parfaits.', indoor: 'Build a breakfast with fruit, grain, and protein (like yogurt or toast & egg).', logTag: '#cooking', logTarget: 1 },
        { id: 'bp-b2', title: 'Practice kitchen tool safety', outdoor: 'Keep camp prep table clear and tidy.', indoor: 'Demonstrate safe knife grip (claw fingers) cutting a soft banana or strawberry.' }
      ],
      silver: [
        { id: 'bp-s1', title: 'Cook a warm breakfast with adult supervision', outdoor: 'Make camp pancakes or scrambled eggs on a camp stove.', indoor: 'Make scrambled eggs, oatmeal, or pancakes on the kitchen stove.', logTag: '#cooking', logTarget: 2 },
        { id: 'bp-s2', title: 'Serve & wash dishes cleanly', outdoor: 'Use a 2-basin camp wash/rinse setup.', indoor: 'Wash, dry, and put away every dish you used.' }
      ],
      gold: [
        { id: 'bp-g1', title: 'Host a Weekend Family Breakfast', outdoor: 'Cook a complete camp breakfast for your group.', indoor: 'Plan, cook (with adult help), and serve breakfast for your family.', logTag: '#cooking', logTarget: 3 },
        { id: 'bp-g2', title: 'Master timing two items together', outdoor: 'Keep fruit ready while warm food finishes.', indoor: 'Have toast/fruit and main dish finish warm at the same time.' }
      ],
      quiz: [
        { question: 'Which way should pan handles point on a stove?', options: ['Sticking out over the walkway', 'Turned inward away from the edge (and off other burners)', 'Straight up'], answerIndex: 1, explanation: 'Inward handles prevent accidental spills and burns.' },
        { question: 'What does "mise en place" mean in cooking?', options: ['Cooking very fast', 'Measuring and setting out ingredients before starting', 'Washing pans first'], answerIndex: 1, explanation: 'Having ingredients ready makes cooking calmer and safer.' },
        { question: 'How should your fingers hold food when slicing?', options: ['Flat fingers toward the blade', 'Curled back in a "bear claw" grip', 'Eyes closed'], answerIndex: 1, explanation: 'Curling fingertips inward protects them from the knife edge.' }
      ]
    }),

    makeBadge({
      id: 'fire-stove-safety',
      name: 'Fire & Stove Safety',
      trackId: 'camp-kitchen',
      shape: 'shield',
      iconId: 'flame',
      difficulty: 'quick',
      isCore: true,
      tags: ['#camping', '#cooking'],
      summary: 'Respecting heat, stoves, and campfires keeps homes and forests safe.',
      tips: [
        'Fire needs 3 things (the Fire Triangle): Heat, Fuel, and Oxygen.',
        'Never pour water on a grease fire—smother it with a metal lid or baking soda!'
      ],
      bronze: [
        { id: 'fs-b1', title: 'Learn the Fire Triangle', outdoor: 'Explain how water removes heat and dirt removes oxygen.', indoor: 'Draw the Fire Triangle (Heat, Fuel, Oxygen) and how to break it.' },
        { id: 'fs-b2', title: 'Check home smoke alarms & exits', outdoor: 'Inspect a safe 10-foot clear zone around a fire pit.', indoor: 'Locate every smoke alarm and 2 exits from your bedroom with an adult.' }
      ],
      silver: [
        { id: 'fs-s1', title: 'Practice Stop, Drop, and Roll', outdoor: 'Practice on grass.', indoor: 'Demonstrate Stop, Drop, and Roll with hands covering your face.' },
        { id: 'fs-s2', title: 'Know kitchen & camp stove rules', outdoor: 'Keep camp stoves on flat ground away from tents.', indoor: 'List 3 stove safety rules (oven mitts, clear towels, adult supervision).' }
      ],
      gold: [
        { id: 'fs-g1', title: 'Know the "Cold Out" campfire test', outdoor: 'Douse, stir, douse again until ashes feel cool to the back of a hand.', indoor: 'Explain the Douse-Stir-Feel rule and why smoldering coals are dangerous.' },
        { id: 'fs-g2', title: 'Create a Home Fire Escape Meeting Spot', outdoor: 'Pick a front-yard tree or mailbox meeting point.', indoor: 'Agree on an outside family meeting spot in case of a fire alarm.' }
      ],
      quiz: [
        { question: 'What are the 3 parts of the Fire Triangle?', options: ['Heat, Fuel, Oxygen', 'Water, Wood, Wind', 'Smoke, Ash, Sparks'], answerIndex: 0, explanation: 'Removing any one of Heat, Fuel, or Oxygen puts a fire out.' },
        { question: 'Should you EVER pour water on a grease pan fire?', options: ['Yes, lots of water', 'No! Water splashes burning oil—cover with a metal lid instead', 'Blow on it hard'], answerIndex: 1, explanation: 'Water flashes to steam and spreads flaming grease; smothering cuts off oxygen.' },
        { question: 'When is a campfire truly out?', options: ['When flames disappear', 'When drowned, stirred, and cool to the touch', 'After 5 minutes'], answerIndex: 1, explanation: 'Hidden coals can reignite hours later unless fully drowned and cool.' }
      ]
    }),

    makeBadge({
      id: 'hydration-nutrition',
      name: 'Hydration & Nutrition',
      trackId: 'camp-kitchen',
      shape: 'hexagon',
      iconId: 'water',
      difficulty: 'quick',
      isCore: false,
      tags: ['#cooking', '#fitness'],
      summary: 'Your body is an adventure engine—clean water and colorful foods keep it humming.',
      tips: [
        'Don’t wait until you feel super thirsty to drink water during play.',
        'Aim for a "rainbow plate"—different colored fruits and veggies carry different vitamins.'
      ],
      bronze: [
        { id: 'hn-b1', title: 'Complete a 1-day water tracker', outdoor: 'Carry a reusable bottle on an outing.', indoor: 'Drink water regularly through the day and log your refills.' },
        { id: 'hn-b2', title: 'Build a Rainbow Plate', outdoor: 'Pack 3 different colored fruits/veggies for a picnic.', indoor: 'Eat at least 3 different colors of fruits or veggies in one day.', logTag: '#cooking', logTarget: 1 }
      ],
      silver: [
        { id: 'hn-s1', title: 'Compare water vs. sugary drinks', outdoor: 'Notice how water refreshes better during sports.', indoor: 'Check grams of sugar on 2 drinks vs. plain water or fruit-infused water.' },
        { id: 'hn-s2', title: 'Learn wilderness water treatment', outdoor: 'Learn why stream water must be boiled or filtered.', indoor: 'Explain 2 ways scouts make wild water safe (rolling boil or filter).' }
      ],
      gold: [
        { id: 'hn-g1', title: 'Make a fresh fruit-infused water', outdoor: 'Chill cucumber/berry water for a summer hike.', indoor: 'Infuse a pitcher of water with lemon, orange, or berries for family.' },
        { id: 'hn-g2', title: 'Design a 1-Day Explorer Menu', outdoor: 'Plan breakfast, lunch, dinner, and water needs for camp.', indoor: 'Write a balanced 1-day meal & hydration plan with all food groups.' }
      ],
      quiz: [
        { question: 'Should you drink untreated water straight from a clear mountain stream?', options: ['Yes, clear water is always safe', 'No—boil or filter it first to remove invisible germs', 'Only if it is cold'], answerIndex: 1, explanation: 'Even crystal-clear streams can carry microscopic parasites like Giardia.' },
        { question: 'What is a simple sign you are well-hydrated?', options: ['Feeling dizzy', 'Light pale-yellow urine and steady energy', 'Dry lips'], answerIndex: 1, explanation: 'Pale-yellow urine and good energy indicate solid hydration.' },
        { question: 'Why eat different colored fruits and vegetables?', options: ['They look neat only', 'Different colors provide different vitamins and minerals', 'They all taste identical'], answerIndex: 1, explanation: 'Each plant pigment comes with unique nutrients for eyes, muscles, and immunity.' }
      ]
    }),

    // ==================== 8. LIFE SKILLS & SERVICE ====================
    makeBadge({
      id: 'citizenship',
      name: 'Citizenship',
      trackId: 'life-service',
      shape: 'shield',
      iconId: 'flag',
      difficulty: 'quick',
      isCore: true,
      tags: ['#service'],
      summary: 'Good citizens know their community, respect others, and speak up constructively.',
      tips: [
        'Citizenship starts right on your block—greeting neighbors and caring for shared spaces.',
        'Listening respectfully to different viewpoints is a superpower.'
      ],
      bronze: [
        { id: 'cz-b1', title: 'Map 3 community helpers near you', outdoor: 'Walk past a library, fire station, post office, or park.', indoor: 'Identify your local library, fire station, and city council/mayor.' },
        { id: 'cz-b2', title: 'Learn basic flag respect', outdoor: 'Observe how flags are raised and flown outdoors.', indoor: 'Explain 2 ways to display or fold a flag respectfully.' }
      ],
      silver: [
        { id: 'cz-s1', title: 'Interview a community helper or elder', outdoor: 'Thank a librarian, mail carrier, or park ranger.', indoor: 'Ask a parent, grandparent, or neighbor what makes a great community.' },
        { id: 'cz-s2', title: 'Write a "Make It Better" idea', outdoor: 'Spot something your neighborhood park could improve.', indoor: 'Draft a polite 4-sentence letter suggesting a helpful community improvement.' }
      ],
      gold: [
        { id: 'cz-g1', title: 'Learn how local laws or rules are made', outdoor: 'Visit a public library or civic landmark.', indoor: 'Explain the 3 branches of government or how a community vote works.' },
        { id: 'cz-g2', title: 'Lead by example for 3 days', outdoor: 'Hold doors and greet neighbors kindly.', indoor: 'Log 2 acts of respectful citizenship in your Field Logbook.', logTag: '#service', logTarget: 2 }
      ],
      quiz: [
        { question: 'What is a key habit of an active citizen?', options: ['Ignoring shared spaces', 'Helping care for the community and respecting others', 'Never asking questions'], answerIndex: 1, explanation: 'Citizenship means contributing positively to the people and places around you.' },
        { question: 'Who pays for public libraries, parks, and fire departments?', options: ['Community taxes shared by citizens', 'Magic', 'Nobody'], answerIndex: 0, explanation: 'Local taxes fund shared services everyone relies on.' },
        { question: 'When disagreeing with someone in a group, what should a scout do?', options: ['Interrupt loudly', 'Listen calmly and share ideas respectfully', 'Walk out'], answerIndex: 1, explanation: 'Respectful dialogue solves problems far better than arguing.' }
      ]
    }),

    makeBadge({
      id: 'tool-master',
      name: 'Tool Master',
      trackId: 'life-service',
      shape: 'hexagon',
      iconId: 'wrench',
      difficulty: 'quick',
      isCore: false,
      tags: ['#maker', '#service'],
      summary: 'Knowing the right tool—and how to care for it—lets you fix things with confidence.',
      tips: [
        'Righty-tighty (clockwise) tightens most screws; lefty-loosey (counter-clockwise) loosens them.',
        'Put every tool back in its spot clean and dry when finished.'
      ],
      bronze: [
        { id: 'tm-b1', title: 'Identify 5 common household tools', outdoor: 'Inspect a toolbox in a garage or shed with an adult.', indoor: 'Name a Phillips screwdriver, flathead, hammer, pliers, and tape measure.' },
        { id: 'tm-b2', title: 'Practice accurate tape-measure reading', outdoor: 'Measure a picnic table or porch step.', indoor: 'Measure 4 items in your room to the nearest 1/4 inch or centimeter.' }
      ],
      silver: [
        { id: 'tm-s1', title: 'Tighten a loose screw or assemble an item', outdoor: 'Tighten a bike bell or patio chair screw with an adult.', indoor: 'Tighten a loose cabinet handle or help assemble a shelf/toy.', logTag: '#maker', logTarget: 1 },
        { id: 'tm-s2', title: 'Organize a toolbox or utility drawer', outdoor: 'Sort nails, screws, and tools neatly.', indoor: 'Neatly organize a home tool drawer or desk supply kit.' }
      ],
      gold: [
        { id: 'tm-g1', title: 'Complete a real household fix', outdoor: 'Help oil a squeaky gate or tighten a loose bolt.', indoor: 'Help replace batteries, level a picture frame, or fix a wobbly chair.' },
        { id: 'tm-g2', title: 'Know 4 Golden Tool Safety Rules', outdoor: 'Wear eye protection when striking or cutting.', indoor: 'Teach someone 4 rules (right tool, secure workpiece, safety glasses, put away).' }
      ],
      quiz: [
        { question: 'Which way do you turn a standard screw to tighten it?', options: ['Clockwise ("Righty-tighty")', 'Counter-clockwise', 'Pull straight up'], answerIndex: 0, explanation: 'Standard right-hand threads tighten clockwise and loosen counter-clockwise.' },
        { question: 'What is the tip shape of a Phillips screwdriver?', options: ['A single flat slot', 'A plus-sign (+) cross', 'A circle'], answerIndex: 1, explanation: 'Phillips screwdrivers fit cross-shaped (+) screw heads.' },
        { question: 'What should you do with tools when a job is finished?', options: ['Leave them on the floor', 'Wipe clean and return them to their storage spot', 'Hide them'], answerIndex: 1, explanation: 'Storing tools keeps people from tripping and ensures you can find them next time.' }
      ]
    }),

    makeBadge({
      id: 'money-budgeting',
      name: 'Money & Budgeting',
      trackId: 'life-service',
      shape: 'diamond',
      iconId: 'coin',
      difficulty: 'quick',
      isCore: false,
      tags: ['#service'],
      summary: 'Smart scouts split money into Save, Spend, and Share so goals become reality.',
      tips: [
        'Needs are essentials (food, shelter, winter coat); Wants are extras (games, treats).',
        'Comparing price-per-unit at a store reveals which pack is the real bargain.'
      ],
      bronze: [
        { id: 'mb-b1', title: 'Sort 6 Needs vs. Wants', outdoor: 'Spot 3 needs and 3 wants on a store trip.', indoor: 'Make a two-column list of 3 Needs and 3 Wants in your life.' },
        { id: 'mb-b2', title: 'Set up Save / Spend / Share jars', outdoor: 'Plan a savings goal for camp gear.', indoor: 'Label 3 jars or envelopes (Save, Spend, Share) and pick one savings goal.' }
      ],
      silver: [
        { id: 'mb-s1', title: 'Plan a $15 snack or project budget', outdoor: 'Compare prices on a grocery trip with an adult.', indoor: 'Plan a pretend $15 meal or craft list without going over budget.' },
        { id: 'mb-s2', title: 'Track earnings or chores for 1 week', outdoor: 'Earn credit helping with yard work.', indoor: 'Track allowance, chores, or saved coins in a mini ledger.' }
      ],
      gold: [
        { id: 'mb-g1', title: 'Compare unit prices on 2 products', outdoor: 'Compare small vs. family size at a store.', indoor: 'Calculate which is cheaper per item: 4 granola bars for $4 or 6 for $5.' },
        { id: 'mb-g2', title: 'Put your "Share" jar to work', outdoor: 'Donate a small item or coin to a local drive.', indoor: 'Choose a cause or neighbor treat to support with your Share plan.' }
      ],
      quiz: [
        { question: 'Which of these is a "Need" rather than a "Want"?', options: ['A new video game skin', 'Warm winter shoes', 'Candy'], answerIndex: 1, explanation: 'Basic clothing and shelter are Needs; extras are Wants.' },
        { question: 'What are the three classic Scout money buckets?', options: ['Save, Spend, Share', 'Spend, Spend, Borrow', 'Hide, Lose, Forget'], answerIndex: 0, explanation: 'Balancing Save, Spend, and Share builds lifelong financial habits.' },
        { question: 'If 5 apples cost $5 and 2 apples cost $3, which is the better unit price?', options: ['5 for $5 ($1 each)', '2 for $3 ($1.50 each)', 'Same price'], answerIndex: 0, explanation: '$1 per apple beats $1.50 per apple.' }
      ]
    }),

    makeBadge({
      id: 'community-helper',
      name: 'Community Helper',
      trackId: 'life-service',
      shape: 'banner',
      iconId: 'hands',
      difficulty: 'weekend',
      isCore: true,
      tags: ['#service'],
      summary: 'Do a Good Turn Daily—small acts of kindness make neighborhoods stronger.',
      tips: [
        'Helping doesn’t require money; time, kindness, and effort mean the most.',
        'Always check with a parent or guardian before helping strangers.'
      ],
      bronze: [
        { id: 'ch-b1', title: 'Do 3 Good Turns without being asked', outdoor: 'Bring in a neighbor’s bin or water outdoor plants.', indoor: 'Tidy a shared room, help with laundry, or read to a younger sibling.', logTag: '#service', logTarget: 1 },
        { id: 'ch-b2', title: 'Write a thank-you note', outdoor: 'Deliver a card to a teacher, coach, or neighbor.', indoor: 'Write a heartfelt thank-you note to someone who helps you.' }
      ],
      silver: [
        { id: 'ch-s1', title: 'Donate outgrown books, toys, or clothes', outdoor: 'Drop items at a community donation bin or library.', indoor: 'Gather 3 clean, gently used items to donate with an adult.' },
        { id: 'ch-s2', title: 'Log 2 service entries', outdoor: 'Help at a school or park event.', indoor: 'Log 2 #service moments in your Field Logbook.', logTag: '#service', logTarget: 2 }
      ],
      gold: [
        { id: 'ch-g1', title: 'Plan a 30-minute Mini Service Project', outdoor: 'Sweep a sidewalk, plant flowers, or pick up park litter.', indoor: 'Make care cards for a local senior center or children’s hospital.', logTag: '#service', logTarget: 3 },
        { id: 'ch-g2', title: 'Reflect on how helping felt', outdoor: 'Share your project story with your Den.', indoor: 'Write 2 sentences in your Field Logbook about who you helped and why.' }
      ],
      quiz: [
        { question: 'What is the classic Scout service motto?', options: ['Do a Good Turn Daily', 'Wait to be paid', 'Only help on weekends'], answerIndex: 0, explanation: 'Looking for small ways to help every day builds character.' },
        { question: 'What makes a Good Turn extra special?', options: ['Doing it only for a prize', 'Doing it cheerfully without being asked', 'Bragging about it'], answerIndex: 1, explanation: 'Spotting a need and pitching in cheerfully is true leadership.' },
        { question: 'Can you complete community service from a city apartment?', options: ['No, only in the woods', 'Yes! Helping neighbors, writing cards, recycling, and donating all count', 'Only in summer'], answerIndex: 1, explanation: 'Every neighborhood—urban, suburban, or rural—needs kind helpers.' }
      ]
    })
  ];

  TC.data.getBadgeById = function (id) {
    return TC.data.BADGES.find((b) => b.id === id) || null;
  };
})(window.TrailCraft);
