/* Age Division Adapter: Tailors Badge Tasks & Quizzes for Junior (6–8), Trail (9–11), and Senior (12–14) */
(function (TC) {
  // Custom Junior Scouts (Ages 6–8) friendly tasks & easy quizzes for all 32 badges
  const JUNIOR_OVERRIDES = {
    'knot-tyer': {
      bronze: [
        { title: 'Tie a Simple Overhand Knot', outdoor: 'Tie one simple knot in a jump rope or thick string outside.', indoor: 'Make a simple knot using a chunky shoelace or hoodie string.' },
        { title: 'Practice Tying a Bow (Like Shoes!)', outdoor: 'Tie your sneakers snugly before going for a walk.', indoor: 'Practice tying a big bow on a shoe or around a pillow with an adult.' }
      ],
      silver: [
        { title: 'Make a Chain of 3 Loops', outdoor: 'Tie 3 big loops in a jump rope or yarn.', indoor: 'Make 3 finger-loops in yarn or thick string like a chain.' },
        { title: 'Roll Up a Rope Neatly', outdoor: 'Wind up a jump rope or garden hose neatly.', indoor: 'Wrap a shoelace or jump rope into a tidy bundle.' }
      ],
      gold: [
        { title: 'Tie a Loop Around a Chair or Post', outdoor: 'Wrap a string around a fence post and tie a simple bow.', indoor: 'Tie a ribbon or string neatly around a chair leg and untie it.' },
        { title: 'Show a Grown-Up Your Favorite Knot', outdoor: 'Demonstrate your knot outside.', indoor: 'Show a parent or sibling how to tie your favorite knot!' }
      ],
      quiz: [
        { question: 'What is the easiest thing to practice knots with?', options: ['A thick shoelace or jump rope', 'A tiny piece of hair', 'A wooden stick'], answerIndex: 0, explanation: 'Thick laces and ropes are easy for hands to hold and see!' },
        { question: 'What kind of knot holds most sneakers closed?', options: ['A Bow Knot', 'A Glue Knot', 'No knot at all'], answerIndex: 0, explanation: 'A bow knot stays snug and unties with one gentle pull!' },
        { question: 'What should you do with rope when you finish playing?', options: ['Leave it tangled on the floor', 'Roll or coil it up neatly', 'Throw it in a puddle'], answerIndex: 1, explanation: 'Rolling up rope keeps it safe so nobody trips!' }
      ]
    },
    'shelter-builder': {
      bronze: [
        { title: 'Build a Cozy Blanket Fort', outdoor: 'Drape a sheet over two lawn chairs to make shade.', indoor: 'Drape a blanket over two chairs to build a cozy hideout.' },
        { title: 'Pick a Safe Spot', outdoor: 'Find a flat, dry spot of grass with no puddles.', indoor: 'Clear toys off the floor so your fort is comfy and safe.' }
      ],
      silver: [
        { title: 'Make a Mini Toy Tent', outdoor: 'Build a tiny leaf tent for a pinecone or toy.', indoor: 'Build a mini tent for a stuffed animal using a towel or paper.' },
        { title: 'Pack 3 Cozy Camp Items', outdoor: 'Bring a water bottle, snack, and hat into your shade fort.', indoor: 'Bring a flashlight, book, and pillow into your blanket fort.' }
      ],
      gold: [
        { title: 'Make a Strong Roof', outdoor: 'Use clothespins or books to hold corners steady.', indoor: 'Clip blanket corners with clothespins so the roof stays up!' },
        { title: 'Story Time in Your Fort', outdoor: 'Eat a snack inside your outdoor shade fort.', indoor: 'Read a story or draw a picture inside your fort.' }
      ],
      quiz: [
        { question: 'Where is the best spot to build a tent outside?', options: ['In a deep mud puddle', 'On flat, dry ground', 'On top of an ant hill'], answerIndex: 1, explanation: 'Flat, dry ground keeps you warm and dry!' },
        { question: 'What does a shelter protect you from?', options: ['Sun, wind, and rain', 'Homework', 'Gravity'], answerIndex: 0, explanation: 'Shelters keep campers shady, cozy, and dry.' },
        { question: 'What is a fun indoor shelter you can build at home?', options: ['A blanket-and-chair fort', 'A swimming pool', 'A treehouse on the ceiling'], answerIndex: 0, explanation: 'Blankets and chairs make awesome indoor shelters!' }
      ]
    },
    'trail-navigator': {
      bronze: [
        { title: 'Find Where the Sun Comes Up', outdoor: 'Point to the sun in the morning (East) or evening (West).', indoor: 'Look out a window to see which side of your home gets morning sun!' },
        { title: 'Follow Left & Right Directions', outdoor: 'Play "Captain Says" turning Left and Right on a walk.', indoor: 'Play a Left/Right treasure walk across a room with an adult.' }
      ],
      silver: [
        { title: 'Draw a Map of Your Room', outdoor: 'Draw your yard or favorite park with swings and trees.', indoor: 'Draw a simple map of your bedroom showing your bed and door.' },
        { title: 'Count Your Steps', outdoor: 'Count how many steps from your door to the sidewalk.', indoor: 'Count how many steps from your bed to the kitchen!' }
      ],
      gold: [
        { title: 'Hide a Toy & Draw an X', outdoor: 'Hide a toy in the yard and draw where X marks the spot.', indoor: 'Hide a stuffed animal and draw a map with an X for family to find.' },
        { title: 'Learn the "Hug a Tree / Stay Put" Rule', outdoor: 'Practice staying right where you are if you ever get separated.', indoor: 'Tell a grown-up what to do if you ever get lost: Stop and stay put!' }
      ],
      quiz: [
        { question: 'What letter stands for NORTH on a compass?', options: ['N', 'S', 'E'], answerIndex: 0, explanation: 'N is for North—it sits right at the top of a compass!' },
        { question: 'If you ever get separated from your grown-up, what should you do first?', options: ['Run far away', 'Stop and stay in one safe spot', 'Hide under a car'], answerIndex: 1, explanation: 'Stopping and staying put makes it much easier for grown-ups to find you.' },
        { question: 'What does an X usually mean on a treasure map?', options: ['Where the treasure is hidden!', 'Time for lunch', 'A rainy cloud'], answerIndex: 0, explanation: 'X marks the spot!' }
      ]
    },
    'leave-no-trace': {
      bronze: [
        { title: 'Put Trash in the Bin', outdoor: 'Carry your snack wrapper until you find a trash can.', indoor: 'Throw away 3 pieces of trash or wrappers in the right bin.' },
        { title: 'Be Gentle to Plants & Bugs', outdoor: 'Look at flowers and bugs without squishing them.', indoor: 'Draw a happy tree and a bug and talk about how to be kind to nature.' }
      ],
      silver: [
        { title: 'Use a Reusable Bottle', outdoor: 'Bring a refillable water bottle on an outing.', indoor: 'Use a reusable cup or bottle all day instead of throw-away cups.' },
        { title: 'Stay on the Path', outdoor: 'Walk right down the middle of the sidewalk or park path.', indoor: 'Help sort 5 clean recyclables (paper/plastic) with a grown-up.' }
      ],
      gold: [
        { title: '5-Minute Helper Cleanup', outdoor: 'Pick up 5 pieces of litter with a grown-up and gloves.', indoor: 'Help tidy a shared room so it looks even nicer than before!' },
        { title: 'Say the Nature Helper Promise', outdoor: 'Tell someone one way to keep parks clean.', indoor: 'Say aloud: "I will leave every place cleaner than I found it!"' }
      ],
      quiz: [
        { question: 'Where should empty snack wrappers go when you are at a park?', options: ['On the grass', 'In a trash can or back in your bag', 'In a pond'], answerIndex: 1, explanation: 'Packing trash out keeps animals and parks safe and clean!' },
        { question: 'Should we feed wild squirrels or ducks human candy?', options: ['No—wild animals need their own natural food', 'Yes, lots of candy', 'Only on Mondays'], answerIndex: 0, explanation: 'Human treats can give wild animals tummy aches.' },
        { question: 'How should we watch wild animals?', options: ['Chase them', 'Quietly from a safe distance', 'Pick them up'], answerIndex: 1, explanation: 'Watching quietly keeps both you and the animal happy and safe.' }
      ]
    },
    'angler': {
      bronze: [
        { title: 'Name 2 Kinds of Fish', outdoor: 'Spot fish in a pond, creek, or aquarium.', indoor: 'Look at pictures of 2 fish (like goldfish, trout, or bass) and draw one!' },
        { title: 'Practice Soft Toss Aim', outdoor: 'Gently toss a soft ball onto a target on the grass 5 times.', indoor: 'Gently toss rolled-up socks into a laundry basket 5 times.' }
      ],
      silver: [
        { title: 'Learn Gentle Fish Hands', outdoor: 'Learn why we wet our hands before touching a fish.', indoor: 'Tell a grown-up why fish need to stay in water to breathe.' },
        { title: 'Count Fish Parts', outdoor: 'Point out fins and tail on a real or picture fish.', indoor: 'Draw a fish with a tail, fins, gills, and a big smile!' }
      ],
      gold: [
        { title: 'Go Water-Watching', outdoor: 'Visit a pond, pier, or fountain for 10 minutes with a grown-up.', indoor: 'Make a pretend paper fishing rod with a magnet or paperclip fish!' },
        { title: 'Learn the "Look Behind You" Rule', outdoor: 'Practice checking behind you before tossing anything.', indoor: 'Show a grown-up how to look behind you before casting.' }
      ],
      quiz: [
        { question: 'What do fish use to swim through the water?', options: ['Fins and a tail', 'Wheels', 'Wings'], answerIndex: 0, explanation: 'Fish wiggle their tails and steer with their fins!' },
        { question: 'How do fish breathe underwater?', options: ['With gills', 'With a snorkel', 'They hold their breath'], answerIndex: 0, explanation: 'Gills pull oxygen straight out of the water.' },
        { question: 'Why should we always fish with a grown-up?', options: ['To stay safe near water and hooks', 'Because fish are loud', 'No reason'], answerIndex: 0, explanation: 'Grown-ups help keep water adventures safe and fun.' }
      ]
    },
    'knot-rig-master': {
      bronze: [
        { title: 'Tie Yarn to a Paperclip', outdoor: 'Tie a string onto a stick like a pretend fishing pole.', indoor: 'Tie yarn or string neatly onto a keyring or paperclip (no sharp hooks!).' },
        { title: 'Learn What a Bobber Does', outdoor: 'Float a cork or leaf in a puddle or basin.', indoor: 'Float a plastic bottle cap in a bowl of water like a fishing bobber!' }
      ],
      silver: [
        { title: 'Test Float vs. Sink', outdoor: 'Test a twig (floats) and a pebble (sinks) in water.', indoor: 'Test 4 safe items in a sink/bowl to see what floats like a bobber and what sinks like a weight!' },
        { title: 'Wind String on a Cardboard Spool', outdoor: 'Wrap extra string neatly around a stick.', indoor: 'Wrap yarn neatly around a small piece of cardboard.' }
      ],
      gold: [
        { title: 'Design a Silly Fishing Lure', outdoor: 'Notice bright colors on bugs near water.', indoor: 'Draw a colorful pretend fishing lure that a fish would love!' },
        { title: 'Keep Line Out of Nature', outdoor: 'Always throw scrap string in the trash.', indoor: 'Tell a grown-up why tangled string hurts birds and turtles.' }
      ],
      quiz: [
        { question: 'What happens to a bobber when a fish nibbles the bait?', options: ['It dips under the water!', 'It flies to the moon', 'It turns into a rock'], answerIndex: 0, explanation: 'When the bobber bobs under, a fish is saying hello!' },
        { question: 'Is it safer for kids to practice fishing knots with a paperclip or a sharp hook?', options: ['A safe paperclip or keyring', 'A sharp hook', 'Scissors'], answerIndex: 0, explanation: 'Paperclips and keyrings let you practice safely with zero pokes!' },
        { question: 'Which item floats on top of water?', options: ['A heavy rock', 'A plastic bobber or dry leaf', 'A metal coin'], answerIndex: 1, explanation: 'Bobbers are full of air so they float right on top!' }
      ]
    },
    'tide-weather-reader': {
      bronze: [
        { title: 'Look at Today’s Sky', outdoor: 'Tell if today is sunny, cloudy, windy, or rainy.', indoor: 'Look out the window and draw today’s weather!' },
        { title: 'Spot a Puffy Cloud Shape', outdoor: 'Find a cloud that looks like an animal or boat.', indoor: 'Look out a window or sky photo and name a fun cloud shape.' }
      ],
      silver: [
        { title: 'Check the Weather for 2 Days', outdoor: 'Notice if today feels warmer or cooler than yesterday.', indoor: 'Log 2 weather notes in your Field Logbook!' },
        { title: 'Learn the Thunder Rule', outdoor: 'Know to go inside right away if you hear thunder.', indoor: 'Say the rhyme: "When thunder roars, go indoors!"' }
      ],
      gold: [
        { title: 'Learn What Pulls Ocean Waves & Tides', outdoor: 'Look for the Moon in the sky.', indoor: 'Draw the Moon shining over the ocean waves!' },
        { title: 'Pick the Right Outfit for Weather', outdoor: 'Choose a coat, hat, or raincoat that matches today’s weather.', indoor: 'Match 3 weather types (rain, snow, sun) to the right Scout gear.' }
      ],
      quiz: [
        { question: 'What should you do if you hear thunder while playing outside?', options: ['Go indoors right away', 'Stand under a tall tree', 'Keep splashing'], answerIndex: 0, explanation: 'When thunder roars, go indoors!' },
        { question: 'What falls from dark rain clouds?', options: ['Raindrops!', 'Bananas', 'Sand'], answerIndex: 0, explanation: 'Heavy dark clouds carry lots of water droplets.' },
        { question: 'What in the night sky pulls Earth’s ocean tides?', options: ['The Moon', 'Airplanes', 'Birds'], answerIndex: 0, explanation: 'The Moon’s gentle pull moves the ocean tides in and out!' }
      ]
    },
    'water-safety': {
      bronze: [
        { title: 'Always Swim With a Grown-Up', outdoor: 'Hold a grown-up’s hand near pools, lakes, or beaches.', indoor: 'Tell a grown-up the #1 Water Rule: Never swim alone!' },
        { title: 'Try On a Life Jacket', outdoor: 'Buckle up a snug life jacket before going on a boat or dock.', indoor: 'Point to where the buckles go on a life jacket (or draw one!).' }
      ],
      silver: [
        { title: 'Practice "Throw, Don’t Jump"', outdoor: 'Toss a pool noodle or cushion onto the grass.', indoor: 'Practice tossing a soft pillow to a chair while calling "Get a grown-up!"' },
        { title: 'Walk, Don’t Run Near Water', outdoor: 'Practice careful walking feet on wet pool decks.', indoor: 'Explain why running near wet pools is slippery and unsafe.' }
      ],
      gold: [
        { title: 'Sun & Water Ready', outdoor: 'Wear sunscreen and drink water on a sunny day.', indoor: 'Pack a pretend beach bag with 3 safe items (water, hat, towel).' },
        { title: 'Know Who to Call for Help', outdoor: 'Spot the lifeguard chair at a pool or beach.', indoor: 'Name 2 helpers near water (parents and lifeguards).' }
      ],
      quiz: [
        { question: 'Should a kid ever go near a pool or lake without a grown-up?', options: ['No—always have a grown-up watching!', 'Yes, if it is sunny', 'Only on weekends'], answerIndex: 0, explanation: 'Always swim with a grown-up watching.' },
        { question: 'Why do we walk instead of run around swimming pools?', options: ['Wet ground is slippery!', 'Running is too slow', 'Shoes get loud'], answerIndex: 0, explanation: 'Walking keeps you from slipping on wet decks.' },
        { question: 'What helps keep you floating safely on a boat?', options: ['A snug life jacket', 'Heavy boots', 'A backpack of rocks'], answerIndex: 0, explanation: 'A buckled life jacket keeps your head safely above water!' }
      ]
    },
    'bird-spotter': {
      bronze: [
        { title: 'Spot 2 Birds', outdoor: 'Look in trees, grass, or the sky for 2 birds.', indoor: 'Watch from a window and count 2 birds flying or perching!' },
        { title: 'Notice Bird Colors', outdoor: 'Name the colors on a bird you saw.', indoor: 'Color or draw a bird you spotted (like a blue jay, robin, or pigeon).' }
      ],
      silver: [
        { title: 'Listen for Bird Songs', outdoor: 'Close your eyes for 1 minute and count how many chirps you hear.', indoor: 'Open a window or listen to a bird sound and try chirping back!' },
        { title: 'Flap Like Different Birds', outdoor: 'Try slow eagle flaps and fast hummingbird flaps outside.', indoor: 'Act out how an eagle glides vs. how a tiny sparrow hops!' }
      ],
      gold: [
        { title: 'Make a Bird Helper', outdoor: 'Put out a shallow dish of fresh water with a grown-up.', indoor: 'Tape a paper star on a big window so birds see the glass safely.' },
        { title: 'Log 2 Bird Sightings', outdoor: 'Add your bird spots to your Field Logbook.', indoor: 'Tell your Field Logbook about 2 birds you saw this week!' }
      ],
      quiz: [
        { question: 'What covers a bird’s body to help it fly and stay warm?', options: ['Feathers', 'Scales', 'Shells'], answerIndex: 0, explanation: 'Feathers are light, warm, and built for flying!' },
        { question: 'How should you move when trying to watch a bird up close?', options: ['Quiet and slow', 'Stomping and shouting', 'Waving a broom'], answerIndex: 0, explanation: 'Moving quietly lets birds feel safe enough to stay!' },
        { question: 'Where do many birds lay their eggs?', options: ['In a cozy nest', 'Under a car tire', 'In a refrigerator'], answerIndex: 0, explanation: 'Birds weave twigs, grass, and moss into safe nests.' }
      ]
    },
    'track-bug-detective': {
      bronze: [
        { title: 'Spot 2 Tiny Bugs (Look, Don’t Squish!)', outdoor: 'Find an ant, ladybug, pill bug, or butterfly outside.', indoor: 'Spot a bug in a book or outside a window and count its legs!' },
        { title: 'Compare Big & Little Footprints', outdoor: 'Make your own footprint in dirt, sand, or wet sidewalk.', indoor: 'Trace your hand or shoe on paper and compare it to a pet or toy paw!' }
      ],
      silver: [
        { title: 'Count Bug Legs', outdoor: 'Watch an ant or beetle walk from a safe distance.', indoor: 'Draw a friendly ladybug with 6 legs and spots!' },
        { title: 'Find a Spiderweb', outdoor: 'Spot a shiny spiderweb on a bush or fence (don’t touch!).', indoor: 'Draw a spiral spiderweb on paper.' }
      ],
      gold: [
        { title: 'Be a Bug Friend', outdoor: 'Gently step around ants on the sidewalk.', indoor: 'Name 1 helpful job bugs do (like bees helping flowers grow!).' },
        { title: 'Log a Nature Clue', outdoor: 'Log a cool bug or track in your Field Logbook.', indoor: 'Draw and log a track or bug you learned about!' }
      ],
      quiz: [
        { question: 'How many legs does an insect like an ant or ladybug have?', options: ['6 legs', '2 legs', '20 legs'], answerIndex: 0, explanation: 'Every insect has 6 legs—spiders have 8!' },
        { question: 'Which helpful insect makes honey and helps flowers grow?', options: ['A honeybee', 'A rock', 'A goldfish'], answerIndex: 0, explanation: 'Bees pollinate flowers and make delicious honey!' },
        { question: 'If you see a buzzing bee or unknown bug, what should you do?', options: ['Look gently from a safe space', 'Grab it with bare hands', 'Step on it'], answerIndex: 0, explanation: 'Giving bugs space keeps both you and the bug safe.' }
      ]
    },
    'night-sky-stars': {
      bronze: [
        { title: 'Spot the Moon!', outdoor: 'Step outside with a grown-up and see if the Moon is big, half, or a sliver.', indoor: 'Peek out a window at night and draw the Moon’s shape!' },
        { title: 'Count 5 Bright Stars', outdoor: 'Count 5 twinkling stars in the night sky.', indoor: 'Stick or draw 5 bright stars on a dark sheet of paper.' }
      ],
      silver: [
        { title: 'Connect the Dots in the Sky', outdoor: 'Look for a group of stars that looks like a spoon or kite.', indoor: 'Draw 7 dots in the shape of the Big Dipper and connect them!' },
        { title: 'Flashlight Star Cave', outdoor: 'Look at stars away from bright porch lights.', indoor: 'Poke 5 tiny holes in a paper cup and shine a flashlight through onto a wall!' }
      ],
      gold: [
        { title: 'Name 2 Planets', outdoor: 'Look for a bright steady planet with a grown-up.', indoor: 'Name Earth plus 1 other planet (like Mars, Saturn, or Jupiter)!' },
        { title: 'Tell a Star Story', outdoor: 'Make up a fun name for a star shape you spotted.', indoor: 'Invent your own constellation shape and give it a cool Scout name!' }
      ],
      quiz: [
        { question: 'What is the closest star to Earth that warms us every day?', options: ['The Sun!', 'The Moon', 'Mars'], answerIndex: 0, explanation: 'The Sun is our very own daytime star!' },
        { question: 'Why does the Moon sometimes look like a banana (crescent)?', options: ['We see only part of its sunlit side', 'Someone took a bite', 'It shrinks'], answerIndex: 0, explanation: 'The Moon stays round—we just see different amounts of sunlight on it!' },
        { question: 'Which planet has giant icy rings around it?', options: ['Saturn', 'Earth', 'The Moon'], answerIndex: 0, explanation: 'Saturn is famous for its bright rings!' }
      ]
    },
    'plant-tree-id': {
      bronze: [
        { title: 'Find 2 Different Leaves', outdoor: 'Pick up 2 fallen leaves from the ground and compare their shapes.', indoor: 'Look at 2 houseplants or leaf pictures and notice how they look different!' },
        { title: 'Make a Crayon Leaf Rubbing', outdoor: 'Put paper on tree bark and rub gently with a crayon.', indoor: 'Put paper over a leaf (or coin) and rub gently with a crayon to reveal its pattern!' }
      ],
      silver: [
        { title: 'Plant a Seed in a Cup', outdoor: 'Plant a flower or bean seed in dirt outside.', indoor: 'Put a dry bean in a damp paper towel inside a clear cup and watch it sprout!' },
        { title: 'Hug a Tree Trunk', outdoor: 'Feel if a tree’s bark is bumpy, smooth, or flaky.', indoor: 'Draw a big tree with roots, trunk, branches, and green leaves!' }
      ],
      gold: [
        { title: 'Water a Plant Helper', outdoor: 'Water a garden plant or tree with a grown-up.', indoor: 'Help water a houseplant or your cup sprout for 3 days!' },
        { title: 'Learn "Leaves of Three, Let It Be"', outdoor: 'Remember never to touch shiny 3-leaf poison ivy.', indoor: 'Say the rhyme aloud: "Leaves of three, let it be!"' }
      ],
      quiz: [
        { question: 'What do plants need to grow big and healthy?', options: ['Water, sunlight, and air', 'Soda and candy', 'Darkness only'], answerIndex: 0, explanation: 'Plants drink water and soak up sunlight to make food!' },
        { question: 'What part of a tree drinks water from underground?', options: ['The roots', 'The leaves', 'The pinecones'], answerIndex: 0, explanation: 'Roots act like underground straws!' },
        { question: 'What does "Leaves of three, let it be" help you avoid?', options: ['Itchy poison ivy', 'Oak trees', 'Dandelions'], answerIndex: 0, explanation: 'Staying away from poison ivy keeps your skin itch-free!' }
      ]
    },
    'plane-spotter': {
      bronze: [
        { title: 'Spot an Airplane or Helicopter', outdoor: 'Look up and spot 1 airplane or helicopter in the sky!', indoor: 'Watch from a window (or picture book) and spot 2 flying machines.' },
        { title: 'Point Out Wings & Tail', outdoor: 'Point to a plane’s wings as it flies over.', indoor: 'Draw an airplane with 2 wings, a nose, and a tail!' }
      ],
      silver: [
        { title: 'Compare Airplane vs. Helicopter', outdoor: 'Listen to the different sounds planes and helicopters make.', indoor: 'Act out a helicopter’s spinning blades vs. a jet’s wide wings!' },
        { title: 'Spot White Sky Trails', outdoor: 'Look for white fluffy trails (contrails) behind high jets.', indoor: 'Draw a jet leaving white sky trails across blue paper.' }
      ],
      gold: [
        { title: 'Be an Airport Control Tower', outdoor: 'Wave planes safely down a chalk runway outside.', indoor: 'Guide a toy plane or paper plane to land safely on a pillow "runway"!' },
        { title: 'Log a Cool Flight', outdoor: 'Log a plane you saw in your Field Logbook.', indoor: 'Tell your Field Logbook what kind of aircraft you would love to fly!' }
      ],
      quiz: [
        { question: 'What helps an airplane stay up in the sky?', options: ['Its wings!', 'Its tires', 'Its seatbelt'], answerIndex: 0, explanation: 'Air rushing over the wings lifts the airplane up!' },
        { question: 'What spins on top of a helicopter to lift it straight up?', options: ['Rotor blades', 'A steering wheel', 'A sail'], answerIndex: 0, explanation: 'Spinning rotor blades act like whirling wings!' },
        { question: 'Who flies the airplane from the cockpit?', options: ['The Pilot', 'The Chef', 'The Mailman'], answerIndex: 0, explanation: 'Pilots fly airplanes safely from airport to airport.' }
      ]
    },
    'aerodynamics-gliders': {
      bronze: [
        { title: 'Fold & Fly a Paper Airplane', outdoor: 'Launch a paper airplane across the grass!', indoor: 'Fold a simple paper plane with a grown-up and fly it down a hallway!' },
        { title: 'Feel the Wind Push', outdoor: 'Hold a piece of paper in a breeze and feel air push it.', indoor: 'Wave a piece of cardboard like a fan to feel moving air!' }
      ],
      silver: [
        { title: 'Test Two Different Throws', outdoor: 'Compare a gentle smooth throw vs. a hard throw.', indoor: 'See whether a gentle level throw or throwing straight up goes farther!' },
        { title: 'Decorate Your Glider', outdoor: 'Add your Scout name to your plane’s wings.', indoor: 'Color racing stripes on your paper glider and give it a cool name!' }
      ],
      gold: [
        { title: 'Hit a Pillow Target', outdoor: 'Try to land your glider near a backpack or chalk circle.', indoor: 'Set a pillow 6 feet away and try to land your paper plane on it!' },
        { title: 'Try a Paperclip Nose Test', outdoor: 'Add 1 paperclip to the nose and see how it flies.', indoor: 'Test flying your glider with and without a paperclip on the nose!' }
      ],
      quiz: [
        { question: 'What invisible stuff holds a paper airplane up in the air?', options: ['Air!', 'Water', 'Strings'], answerIndex: 0, explanation: 'Even though air is invisible, it pushes up on wings!' },
        { question: 'What kind of throw usually makes a paper plane glide smoothly?', options: ['A gentle, straight throw', 'Crumpling it in a ball', 'Dropping it behind you'], answerIndex: 0, explanation: 'Smooth, level throws let the wings catch the air.' },
        { question: 'Which force pulls everything back down toward the ground?', options: ['Gravity', 'Magnetism', 'Bubbles'], answerIndex: 0, explanation: 'Gravity gently pulls your glider back down to land!' }
      ]
    },
    'rocketry': {
      bronze: [
        { title: 'Do a 5-4-3-2-1 Rocket Jump!', outdoor: 'Count down 5-4-3-2-1 BLAST OFF and jump high outside!', indoor: 'Build a simple paper rocket and launch it by blowing through a drinking straw!' },
        { title: 'Draw a Space Rocket', outdoor: 'Draw a giant rocket on the sidewalk with chalk.', indoor: 'Draw a rocket with a pointy nose, window, fins, and bright flames!' }
      ],
      silver: [
        { title: 'Make a Tissue Parachute', outdoor: 'Drop a napkin or tissue gently and watch it float.', indoor: 'Tape 2 strings to a tissue and a tiny toy/paperclip and drop it safely!' },
        { title: 'Count the Rocket Parts', outdoor: 'Point to nose cone, body, and fins on your rocket.', indoor: 'Label the nose cone, body, and 3 fins on your rocket drawing.' }
      ],
      gold: [
        { title: 'Balloon Zoom Test', outdoor: 'Blow up a balloon (with help) and let it zoom across the yard!', indoor: 'Let a blown-up balloon zip across the room to see how rocket push works!' },
        { title: 'Name Your Space Mission', outdoor: 'Pretend you are landing on the Moon!', indoor: 'Pick a planet to visit and name your Scout spaceship!' }
      ],
      quiz: [
        { question: 'Which way do rocket flames push to make a rocket go UP?', options: ['Downward!', 'Sideways', 'Upward'], answerIndex: 0, explanation: 'Pushing down blasts the rocket straight up into space!' },
        { question: 'Why do rockets have pointy nose cones?', options: ['To slice smoothly through the air', 'To hold ice cream', 'To make noise'], answerIndex: 0, explanation: 'Pointy tips cut through air much more easily than flat ones.' },
        { question: 'What helps astronauts float safely back down to Earth?', options: ['Giant parachutes!', 'Heavy anchors', 'Bicycles'], answerIndex: 0, explanation: 'Parachutes catch air to slow the capsule down gently.' }
      ]
    },
    'weather-wind': {
      bronze: [
        { title: 'Make a Ribbon Wind-Watcher', outdoor: 'Hold a ribbon or strip of tissue outside to see which way wind blows.', indoor: 'Hold a strip of paper in front of a fan or blow on it to watch it dance!' },
        { title: 'Watch Trees & Flags', outdoor: 'Look at tree leaves to tell if today is calm or windy.', indoor: 'Look out a window at trees or flags to see if the wind is blowing!' }
      ],
      silver: [
        { title: 'Blow a Cotton Ball Race', outdoor: 'Blow a dry leaf across a sidewalk with your breath.', indoor: 'Use a straw to blow a cotton ball or pom-pom across a table!' },
        { title: 'Spin a Pinwheel or Paper Spiral', outdoor: 'Watch a pinwheel spin in the breeze.', indoor: 'Blow on a pinwheel or paper strip to make it spin fast!' }
      ],
      gold: [
        { title: 'Dress for Wind & Rain', outdoor: 'Zip up a windbreaker on a breezy day.', indoor: 'Pick 2 things that keep scouts comfy on a windy day.' },
        { title: 'Log a Windy Day', outdoor: 'Log how windy today felt in your Field Logbook.', indoor: 'Log today’s wind (Calm, Breezy, or Super Windy) in your Logbook!' }
      ],
      quiz: [
        { question: 'What is wind?', options: ['Moving air!', 'Moving grass', 'Giant fans in the clouds'], answerIndex: 0, explanation: 'Wind is air moving across the Earth!' },
        { question: 'How can you tell it is windy outside by looking out a window?', options: ['Tree branches and flags are waving', 'The sidewalk turns purple', 'Cars fly'], answerIndex: 0, explanation: 'Waving trees and flags show us invisible wind at work!' },
        { question: 'What fun toy flies best on a breezy day?', options: ['A kite!', 'A bowling ball', 'A brick'], answerIndex: 0, explanation: 'Kites ride the wind high into the sky!' }
      ]
    },
    'junior-coder': {
      bronze: [
        { title: 'Play "Robot & Programmer"', outdoor: 'Tell a grown-up "Take 3 steps forward, turn right!" on a walk.', indoor: 'Give exact step-by-step robot directions to walk from a chair to the door!' },
        { title: 'Spot a Pattern (Loop!)', outdoor: 'Make a clap-stomp-clap-stomp repeating pattern.', indoor: 'Build a color pattern with blocks or crayons (Red, Blue, Red, Blue)!' }
      ],
      silver: [
        { title: 'Play the "IF / THEN" Game', outdoor: 'Play "IF I clap, jump; ELSE freeze!"', indoor: 'Play "IF a grown-up says Green, hop; ELSE sit down!"' },
        { title: 'Fix a Mixed-Up Story (Debug!)', outdoor: 'Put 3 outdoor steps in order (Shoes on → Open door → Walk!).', indoor: 'Put "Get toothbrush → Add toothpaste → Brush teeth" in the right order!' }
      ],
      gold: [
        { title: 'Draw Your Own Video Game Idea', outdoor: 'Invent a chalk maze game on the sidewalk.', indoor: 'Draw a maze or game hero on paper and explain how to win!' },
        { title: 'Know the #1 Online Safety Rule', outdoor: 'Always ask a grown-up before using a new app.', indoor: 'Tell a grown-up: Never share your real name or address online!' }
      ],
      quiz: [
        { question: 'What is "coding"?', options: ['Giving step-by-step instructions to a computer', 'Painting a wall', 'Cooking soup'], answerIndex: 0, explanation: 'Computers follow clear step-by-step instructions called code!' },
        { question: 'If a computer repeats the same move 5 times, what is that called?', options: ['A Loop!', 'A Nap', 'A Sandwich'], answerIndex: 0, explanation: 'Loops repeat actions over and over.' },
        { question: 'Who should you ask before downloading a new game or talking online?', options: ['A parent or trusted grown-up', 'Nobody', 'A stranger'], answerIndex: 0, explanation: 'Checking with a grown-up keeps kids safe online!' }
      ]
    },
    'circuits-electronics': {
      bronze: [
        { title: 'Flashlight On & Off Detective', outdoor: 'Turn a flashlight on and off to see how the switch works.', indoor: 'Find 3 switches at home (light switch, flashlight, toy) with a grown-up!' },
        { title: 'Learn Outlet Safety', outdoor: 'Keep electronics away from rain and puddles.', indoor: 'Say the Golden Rule: Never put fingers or toys in wall outlets!' }
      ],
      silver: [
        { title: 'Spot Things Powered by Batteries', outdoor: 'Name 2 battery-powered camp tools (flashlight, walkie-talkie).', indoor: 'Go on a safe hunt and count 4 things at home that use batteries!' },
        { title: 'Draw a Battery & Light Bulb', outdoor: 'Trace how a flashlight lights up.', indoor: 'Draw a battery connected by two lines to a glowing light bulb!' }
      ],
      gold: [
        { title: 'Save Energy Helper', outdoor: 'Notice solar lights charging in the sun.', indoor: 'Turn off lights when leaving a room for 2 days to save electricity!' },
        { title: 'Test Metal vs. Plastic', outdoor: 'Find 2 shiny metal things and 2 plastic things.', indoor: 'Sort 4 safe toys into Metal and Plastic/Wood!' }
      ],
      quiz: [
        { question: 'What should kids NEVER touch or poke things into?', options: ['Wall electrical outlets', 'A pillow', 'A plastic toy'], answerIndex: 0, explanation: 'Wall outlets carry strong electricity—only grown-ups plug cords in!' },
        { question: 'What does a light switch do when you flip it ON?', options: ['Closes the loop so electricity lights the bulb', 'Pours water on it', 'Makes it heavier'], answerIndex: 0, explanation: 'A switch turns the flow of electricity on and off!' },
        { question: 'What powers a portable camp flashlight?', options: ['Batteries', 'Grass', 'Wind'], answerIndex: 0, explanation: 'Batteries store safe portable energy for flashlights!' }
      ]
    },
    'maker-woodworking': {
      bronze: [
        { title: 'Build a Block or Cardboard Tower', outdoor: 'Stack flat rocks or sticks into a neat mini tower.', indoor: 'Build the tallest tower you can with LEGOs, blocks, or paper cups!' },
        { title: 'Draw Your Invention First', outdoor: 'Sketch a cool treehouse idea.', indoor: 'Draw a picture of something awesome you want to build!' }
      ],
      silver: [
        { title: 'Build a Bridge for a Toy Car', outdoor: 'Lay a flat stick across two rocks for a mini bridge.', indoor: 'Make a paper or cardboard bridge between two books that holds a toy!' },
        { title: 'Make Something Useful', outdoor: 'Decorate a cool rock paperweight.', indoor: 'Turn an empty box or paper tube into a pencil cup or robot!' }
      ],
      gold: [
        { title: 'Test & Make It Stronger', outdoor: 'Test if your tower stands up to a gentle breeze.', indoor: 'Test your build, find one wobbly spot, and tape or rebuild it stronger!' },
        { title: 'Show Off Your Creation', outdoor: 'Show your build to a friend or neighbor.', indoor: 'Show your invention to your family and explain how you made it!' }
      ],
      quiz: [
        { question: 'What is the strongest shape for building bridges?', options: ['A Triangle!', 'A wobbly squiggle', 'A wet noodle'], answerIndex: 0, explanation: 'Triangles stay strong and don’t flop sideways!' },
        { question: 'What should you do if your first tower falls down?', options: ['Try again and make the bottom wider!', 'Give up forever', 'Throw the blocks'], answerIndex: 0, explanation: 'Real makers test, learn, and build even stronger!' },
        { question: 'Why wear safety glasses when hammering or cutting wood with a grown-up?', options: ['To protect your eyes from flying chips', 'To look taller', 'To hear better'], answerIndex: 0, explanation: 'Safety glasses keep your eyes safe!' }
      ]
    },
    'secret-codes-radio': {
      bronze: [
        { title: 'Flash 3 Short Beeps / Flashes', outdoor: 'Tap 3 short beats on a stick like a secret signal.', indoor: 'Flash a flashlight 3 short times, 3 long times, 3 short times (S-O-S)!' },
        { title: 'Invent a Secret Handshake', outdoor: 'Practice a secret Scout greeting with a friend.', indoor: 'Invent a 3-move secret handshake with a parent or sibling!' }
      ],
      silver: [
        { title: 'Practice Walkie-Talkie "Over!"', outdoor: 'Practice saying "Over!" at the end of a message across the yard.', indoor: 'Pretend to talk on walkie-talkies from two rooms and say "Over!" when done!' },
        { title: 'Write a Backwards Secret Word', outdoor: 'Write your Scout name backwards in chalk.', indoor: 'Write your favorite animal backwards (like GOD for DOG) and let someone guess!' }
      ],
      gold: [
        { title: 'Make 3 Secret Picture Symbols', outdoor: 'Use twigs to make an arrow showing which way you walked.', indoor: 'Draw 3 secret symbols (Sun = Happy, Star = Awesome, Tree = Camp)!' },
        { title: 'Send a Secret Note', outdoor: 'Leave a friendly coded note for family.', indoor: 'Write a secret backwards or symbol message for someone to solve!' }
      ],
      quiz: [
        { question: 'What do scouts say on a walkie-talkie when they finish talking?', options: ['"Over!"', '"Banana!"', '"Hello again!"'], answerIndex: 0, explanation: '"Over!" tells the other person it is their turn to talk.' },
        { question: 'What is the famous 3-letter help signal in Morse Code?', options: ['S-O-S', 'A-B-C', 'X-Y-Z'], answerIndex: 0, explanation: 'S-O-S (... --- ...) is known all around the world!' },
        { question: 'If you spell "CAT" backwards as a secret code, what is it?', options: ['TAC', 'DOG', 'ATC'], answerIndex: 0, explanation: 'C-A-T backwards is T-A-C!' }
      ]
    },
    'trail-biker': {
      bronze: [
        { title: 'Helmet Check!', outdoor: 'Put on your helmet level over your forehead before riding.', indoor: 'Practice buckling your bike helmet snugly with a grown-up!' },
        { title: 'Go for a 10-Minute Ride or Scoot', outdoor: 'Ride a bike, balance bike, or scooter on a safe sidewalk.', indoor: 'Pedal your legs in the air ("bicycle kicks") on a rug for 30 seconds!' }
      ],
      silver: [
        { title: 'Check Your Tires & Bell', outdoor: 'Squeeze your tires to feel if they are firm and ring your bell!', indoor: 'Point to the pedals, handlebars, and brakes on a bike (or picture).' },
        { title: 'Practice Stopping Smoothly', outdoor: 'Practice braking gently at a chalk stop line.', indoor: 'Play "Red Light, Green Light" stopping fast when someone yells Red Light!' }
      ],
      gold: [
        { title: 'Look Both Ways Rule', outdoor: 'Stop and look Left-Right-Left at every driveway.', indoor: 'Practice Left-Right-Left head turns before crossing a pretend street!' },
        { title: 'Log 2 Rides or Active Days', outdoor: 'Log 2 fun rides in your Field Logbook.', indoor: 'Log 2 active #biking or #fitness adventures in your Logbook!' }
      ],
      quiz: [
        { question: 'What should you ALWAYS wear on your head when riding a bike or scooter?', options: ['A buckled helmet!', 'A baseball cap only', 'Nothing'], answerIndex: 0, explanation: 'Helmets protect your awesome brain!' },
        { question: 'Which way should you look before crossing a driveway or street?', options: ['Left, Right, and Left again', 'Straight up at the sky', 'Eyes closed'], answerIndex: 0, explanation: 'Looking Left-Right-Left makes sure no cars are coming.' },
        { question: 'What helps slow your bike down safely?', options: ['The brakes!', 'Yelling loud', 'Letting go'], answerIndex: 0, explanation: 'Squeezing brakes gently brings your bike to a smooth stop.' }
      ]
    },
    'morning-athlete': {
      bronze: [
        { title: 'Do the Scout Animal Warm-Up', outdoor: 'Hop like a frog 5 times and stretch tall like a giraffe outside.', indoor: 'Do 10 jumping jacks, 5 frog hops, and reach for your toes!' },
        { title: 'Feel Your Heartbeat', outdoor: 'Put your hand on your chest after running to feel your heart thump!', indoor: 'Jump in place for 20 seconds, then feel your fast heartbeat!' }
      ],
      silver: [
        { title: 'Be Active 2 Days', outdoor: 'Play tag, run, or climb at a playground 2 times.', indoor: 'Log 2 #fitness workouts or dance breaks in your Field Logbook!' },
        { title: 'Lead a Mini Stretch', outdoor: 'Lead 2 stretches before outdoor play.', indoor: 'Teach a grown-up 2 stretches (arm circles and sky reaches)!' }
      ],
      gold: [
        { title: 'Hold a 15-Second Superhero Plank', outdoor: 'Hold a strong plank on grass for 15 seconds.', indoor: 'Hold a strong superhero plank on a rug for 15 seconds!' },
        { title: 'Drink Water After Play', outdoor: 'Drink a full glass of water after running around.', indoor: 'Hydrate with water and log your active streak!' }
      ],
      quiz: [
        { question: 'What happens to your heart when you run and jump?', options: ['It beats faster to pump energy!', 'It falls asleep', 'It stops'], answerIndex: 0, explanation: 'Your heart is a super muscle that pumps faster during play!' },
        { question: 'What is the best drink to refresh your body after exercise?', options: ['Cool clean water', 'Syrup', 'Saltwater'], answerIndex: 0, explanation: 'Water keeps muscles happy and strong!' },
        { question: 'Why is stretching good for your body?', options: ['It keeps muscles flexible and ready to move', 'It makes shoes bigger', 'It stops gravity'], answerIndex: 0, explanation: 'Stretching helps your body move smoothly without soreness.' }
      ]
    },
    'first-aid-responder': {
      bronze: [
        { title: 'Know the Magic Help Number: 9-1-1', outdoor: 'Tell a grown-up when to call 9-1-1.', indoor: 'Practice saying "9-1-1" and telling a grown-up your home street or parent’s name!' },
        { title: 'Put a Bandage on a Stuffed Animal', outdoor: 'Check where the bandages live in your family’s bag.', indoor: 'Practice gently putting a bandage on a teddy bear’s "scrape"!' }
      ],
      silver: [
        { title: 'Wash Small Scrapes With Clean Water', outdoor: 'Know to tell a grown-up right away if you get a cut.', indoor: 'Explain the 3 steps for a little scrape: Tell a grown-up, wash gently, add a bandage!' },
        { title: 'Pack 4 Bandages in a Zip Bag', outdoor: 'Carry a tiny bandage pouch on a walk.', indoor: 'Put 4 bandages and a clean tissue in a little zip bag for your backpack!' }
      ],
      gold: [
        { title: 'Know How to Handle a Nosebleed', outdoor: 'Remember to lean slightly forward and get a grown-up.', indoor: 'Show how to pinch your soft nose gently and lean slightly forward!' },
        { title: 'Spot Cool Shade on Hot Days', outdoor: 'Find a shady tree to rest under when it is hot.', indoor: 'Tell a grown-up 2 ways to cool down on a hot day (shade and water!).' }
      ],
      quiz: [
        { question: 'What 3 numbers do you dial in a big emergency?', options: ['9-1-1', '1-2-3', '5-5-5'], answerIndex: 0, explanation: '9-1-1 connects right to police, fire, and ambulance helpers!' },
        { question: 'What should you do if you get a small scrape?', options: ['Tell a grown-up, wash with soap & water, and put on a bandage', 'Rub dirt on it', 'Hide it'], answerIndex: 0, explanation: 'Clean water and a bandage help scrapes heal super fast!' },
        { question: 'If you have a nosebleed, which way should you lean?', options: ['Slightly forward', 'Way far back', 'Upside down'], answerIndex: 0, explanation: 'Leaning slightly forward keeps blood from going down your throat.' }
      ]
    },
    'balance-boarder': {
      bronze: [
        { title: '10-Second Flamingo Stand', outdoor: 'Balance on 1 foot on grass for 10 seconds!', indoor: 'Balance on 1 foot like a flamingo for 10 seconds on each leg!' },
        { title: 'Walk a Straight Line', outdoor: 'Walk carefully along a sidewalk crack like a tightrope.', indoor: 'Walk heel-to-toe along a line of tape (or edge of a rug) without stepping off!' }
      ],
      silver: [
        { title: '5 Bunny Hops & Stick the Landing', outdoor: 'Do 5 jumps on grass and freeze like a statue!', indoor: 'Hop from pillow to pillow (or tape X’s) and freeze for 2 seconds!' },
        { title: 'Bend Your Knees Stance', outdoor: 'Practice athletic bent knees on a scooter or grass.', indoor: 'Show your "surfer balance stance" with bent knees and arms out wide!' }
      ],
      gold: [
        { title: 'Walk Backwards on a Tape Line', outdoor: 'Take 5 careful backward steps on flat grass.', indoor: 'Take 5 slow backward steps along a floor tape line!' },
        { title: 'Build a 3-Pillow Stepping Stone Path', outdoor: 'Hop between 3 chalk circles outside.', indoor: 'Cross the living room stepping only on 3 safe pillows or paper sheets!' }
      ],
      quiz: [
        { question: 'What helps you keep your balance when standing on one foot?', options: ['Holding your arms out wide like airplane wings', 'Closing your eyes and spinning', 'Jumping sideways'], answerIndex: 0, explanation: 'Arms out wide help steady your whole body!' },
        { question: 'Should your knees be stiff or slightly bent for good balance?', options: ['Slightly bent like a surfer', 'Locked super stiff', 'On the ceiling'], answerIndex: 0, explanation: 'Soft, bent knees absorb bumps and keep you steady.' },
        { question: 'What gear protects your head and wrists on a scooter or skateboard?', options: ['Helmet and wrist guards', 'Flip-flops', 'A cape'], answerIndex: 0, explanation: 'Helmets and pads let you learn new skills safely!' }
      ]
    },
    'trail-snack-chef': {
      bronze: [
        { title: 'Wash Hands for 20 Seconds', outdoor: 'Use soap or hand sanitizer before eating outside.', indoor: 'Wash hands with warm water & soap while singing Happy Birthday twice!' },
        { title: 'Mix Your Own Mini Trail Mix', outdoor: 'Bring your trail mix cup on a walk.', indoor: 'Scoop 3 yummy ingredients (like cereal, pretzels, raisins) into a cup and name it!' }
      ],
      silver: [
        { title: 'Make a Fun Fruit Snack', outdoor: 'Pack apple slices or berries for a picnic.', indoor: 'Make "Ants on a Log" or a smiley-face fruit plate with a grown-up!' },
        { title: 'Wipe Up Your Spot', outdoor: 'Toss every wrapper in the trash.', indoor: 'Wipe the counter and put your bowl in the sink after snack time!' }
      ],
      gold: [
        { title: 'Share a Snack With Family', outdoor: 'Serve your trail mix to a friend or family member.', indoor: 'Make a mini trail mix cup for a parent or sibling!' },
        { title: 'Draw Your Signature Snack', outdoor: 'Name your favorite hiking snack.', indoor: 'Draw your custom Trail Mix and list its 3 superpowers!' }
      ],
      quiz: [
        { question: 'What should you ALWAYS do before touching food?', options: ['Wash your hands with soap!', 'Touch your shoes', 'Jump in mud'], answerIndex: 0, explanation: 'Clean hands keep germs off your yummy snacks!' },
        { question: 'Which snack gives you great explorer energy?', options: ['Fruit, pretzels, and seeds/nuts', 'Only frosting', 'A rock'], answerIndex: 0, explanation: 'Fruit and crunchy grains give steady energy for playing!' },
        { question: 'What should you do when you finish making a snack?', options: ['Clean up your crumbs and dishes', 'Leave everything on the floor', 'Hide the spoons'], answerIndex: 0, explanation: 'Good Scout chefs always leave the kitchen tidy!' }
      ]
    },
    'breakfast-pro': {
      bronze: [
        { title: 'Build a Yummy Cold Breakfast', outdoor: 'Eat fruit and cereal or granola on a porch picnic.', indoor: 'Pour cereal or scoop yogurt and top it with fruit all by yourself!' },
        { title: 'Set the Table Helper', outdoor: 'Set out napkins and cups for an outdoor breakfast.', indoor: 'Set napkins, bowls, and spoons for your family’s breakfast!' }
      ],
      silver: [
        { title: 'Help Stir a Warm Breakfast', outdoor: 'Help mix pancake batter at camp (stay back from hot stove!).', indoor: 'Help a grown-up stir pancake batter or scrambled eggs safely!' },
        { title: 'Clear Your Own Dish', outdoor: 'Pack up your camp bowl.', indoor: 'Carry your bowl and cup safely to the sink after eating!' }
      ],
      gold: [
        { title: 'Design a Dream Breakfast Menu', outdoor: 'Pick 3 foods for a camp morning.', indoor: 'Draw a Breakfast Menu card with 1 fruit, 1 grain, and 1 drink!' },
        { title: 'Know the Hot Stove Rule', outdoor: 'Stay 3 big steps back from hot camp stoves.', indoor: 'Tell a grown-up: Never touch hot pans without a grown-up and oven mitts!' }
      ],
      quiz: [
        { question: 'Why is breakfast called the most important meal?', options: ['It gives your brain and body morning fuel!', 'It is the only meal', 'It makes you sleepy'], answerIndex: 0, explanation: 'Breakfast wakes up your body after sleeping all night!' },
        { question: 'Who should turn on the hot stove and handle hot pans?', options: ['A grown-up helping you', 'A pet dog', 'Nobody'], answerIndex: 0, explanation: 'Grown-ups keep hot stoves safe while you help mix and serve!' },
        { question: 'Which is a healthy breakfast combo?', options: ['Oatmeal with berries and milk/water', 'Ice cream and soda', 'Just gum'], answerIndex: 0, explanation: 'Whole grains and fruit give awesome morning energy!' }
      ]
    },
    'fire-stove-safety': {
      bronze: [
        { title: 'Find Your Home’s Smoke Alarms', outdoor: 'Stay 3 big steps back from any campfire or grill.', indoor: 'Walk around with a grown-up and point to 2 smoke alarms on the ceiling!' },
        { title: 'Practice Stop, Drop, and Roll', outdoor: 'Practice rolling safely on soft grass.', indoor: 'Practice Stop, Drop, and Roll on a rug with hands covering your face!' }
      ],
      silver: [
        { title: 'Know 2 Ways Out of Your Room', outdoor: 'Point out your family’s outside meeting spot (like a tree or mailbox).', indoor: 'Show a grown-up 2 exits from your room and agree on an outside meeting spot!' },
        { title: 'Never Play With Matches or Lighters', outdoor: 'Tell a grown-up right away if you ever see matches.', indoor: 'Say the rule aloud: "Matches and lighters are grown-up tools, never toys!"' }
      ],
      gold: [
        { title: 'Know How Water Puts Out Campfires', outdoor: 'Watch a grown-up drown a campfire until it is cool.', indoor: 'Tell a grown-up why campfires need lots of water before leaving camp.' },
        { title: 'Draw Your Family Fire Meeting Spot', outdoor: 'Stand together at your outside meeting spot.', indoor: 'Draw a picture of your family waiting safely at your outside meeting tree/mailbox!' }
      ],
      quiz: [
        { question: 'If you find matches or a lighter, what should you do?', options: ['Don’t touch—tell a grown-up right away!', 'Hide them in your pocket', 'Try to light paper'], answerIndex: 0, explanation: 'Matches and lighters are strictly for grown-ups.' },
        { question: 'What should you do if a smoke alarm beeps loudly?', options: ['Get outside fast with your family to your meeting spot', 'Hide under the bed', 'Go back to sleep'], answerIndex: 0, explanation: 'Never hide—get outside fast and stay outside!' },
        { question: 'How close should kids stand to a campfire or hot grill?', options: ['A safe 3 big steps back', 'Right on top of it', 'Touching the metal'], answerIndex: 0, explanation: 'Keeping a safe safety circle prevents burns!' }
      ]
    },
    'hydration-nutrition': {
      bronze: [
        { title: 'Drink 4 Glasses of Water Today', outdoor: 'Take sips from your water bottle while playing outside.', indoor: 'Drink water with every meal and snack today!' },
        { title: 'Eat 2 Different Colored Fruits or Veggies', outdoor: 'Pack crunchy carrots or apple slices.', indoor: 'Eat 2 different colors (like red apple + green cucumber) today!' }
      ],
      silver: [
        { title: 'Make Fruit-Splash Water', outdoor: 'Pack cool lemon or berry water outside.', indoor: 'Drop a slice of orange, lemon, or berry into a cup of water!' },
        { title: 'Color a Rainbow Plate', outdoor: 'Name 3 fruits or veggies that grow in gardens.', indoor: 'Draw a plate with Red, Orange, and Green healthy foods!' }
      ],
      gold: [
        { title: 'Water Before Thirsty', outdoor: 'Take a water break before you feel super tired.', indoor: 'Tell a grown-up why clean water is better than sugary soda!' },
        { title: 'Try 1 New Healthy Food', outdoor: 'Taste a fresh fruit or veggie.', indoor: 'Take a brave "Scout Bite" of a healthy fruit or vegetable!' }
      ],
      quiz: [
        { question: 'What is the #1 best drink for scouts all day long?', options: ['Clean water!', 'Soda', 'Syrup'], answerIndex: 0, explanation: 'Water keeps your brain sharp and body energized!' },
        { question: 'Should you drink water straight out of a muddy creek?', options: ['No—it can have tiny germs that make tummies sick', 'Yes, always', 'Only if it is cold'], answerIndex: 0, explanation: 'Wild water must be filtered or boiled by a grown-up first.' },
        { question: 'Why is eating a "rainbow" of fruits and veggies awesome?', options: ['Each color gives your body different superpowers (vitamins)!', 'They turn your hair purple', 'No reason'], answerIndex: 0, explanation: 'Carrots help eyes, berries fight germs, and greens build strength!' }
      ]
    },
    'citizenship': {
      bronze: [
        { title: 'Name 2 Community Helpers', outdoor: 'Wave hello to a mail carrier, librarian, or firefighter.', indoor: 'Name 2 helpers in your town (like firefighters, teachers, or librarians)!' },
        { title: 'Practice Polite Scout Manners', outdoor: 'Say "Please", "Thank you", and "Excuse me" on an outing.', indoor: 'Use "Please" and "Thank you" all day long at home!' }
      ],
      silver: [
        { title: 'Hold the Door for Someone', outdoor: 'Hold a door open for a neighbor or family member.', indoor: 'Let someone else go first or pick their favorite game today!' },
        { title: 'Learn Flag Respect', outdoor: 'Stand tall and quiet when you see a flag ceremony.', indoor: 'Draw your country’s flag neatly with pride!' }
      ],
      gold: [
        { title: 'Listen Kindly', outdoor: 'Take turns speaking during a group game.', indoor: 'Listen without interrupting while someone tells a story!' },
        { title: 'Draw Your Neighborhood', outdoor: 'Walk past your local park or library.', indoor: 'Draw your favorite place in your neighborhood (park, school, or library)!' }
      ],
      quiz: [
        { question: 'Who helps put out fires and rescue people in our town?', options: ['Firefighters!', 'Pirates', 'Astronauts'], answerIndex: 0, explanation: 'Firefighters are brave community helpers!' },
        { question: 'What is a great way to be a kind citizen at a park?', options: ['Take turns on swings and pick up trash', 'Push in line', 'Break branches'], answerIndex: 0, explanation: 'Sharing and caring keeps parks awesome for everyone!' },
        { question: 'What magic words show respect to others?', options: ['"Please" and "Thank you"', '"Give me that!"', 'Grumbling'], answerIndex: 0, explanation: 'Polite words brighten everyone’s day!' }
      ]
    },
    'tool-master': {
      bronze: [
        { title: 'Name 3 Household Tools', outdoor: 'Look at tools in a toolbox with a grown-up (look carefully!).', indoor: 'Point out a hammer, screwdriver, and tape measure (real or pictures)!' },
        { title: 'Measure 3 Toys With a Ruler', outdoor: 'Measure a pinecone or stick with a ruler.', indoor: 'Measure 3 toys or books using a ruler or tape measure!' }
      ],
      silver: [
        { title: 'Learn "Righty-Tighty, Lefty-Loosey"', outdoor: 'Twist a water bottle cap tight and loose.', indoor: 'Practice twisting a jar lid or bottle cap right (tight) and left (loose)!' },
        { title: 'Put Things Back Where They Belong', outdoor: 'Put outdoor toys away after playing.', indoor: 'Help organize a supply cup or drawer neatly!' }
      ],
      gold: [
        { title: 'Help With a Grown-Up Fix', outdoor: 'Hand tools safely to a grown-up during a project.', indoor: 'Help a grown-up tighten a loose screw or put batteries in a toy!' },
        { title: 'Know the Tool Safety Rule', outdoor: 'Always ask a grown-up before touching real tools.', indoor: 'Tell a grown-up why sharp or heavy tools need grown-up supervision!' }
      ],
      quiz: [
        { question: 'Which tool helps you measure how long something is?', options: ['A ruler or tape measure', 'A hammer', 'A spoon'], answerIndex: 0, explanation: 'Rulers and tape measures tell us exact lengths!' },
        { question: 'Which way do you twist a bottle cap to close it tight?', options: ['Right ("Righty-tighty")', 'Left', 'Pull straight up'], answerIndex: 0, explanation: 'Righty-tighty closes caps and tightens screws!' },
        { question: 'What should you do when you finish using a tool with a grown-up?', options: ['Put it back safely in its spot', 'Leave it on the stairs', 'Throw it'], answerIndex: 0, explanation: 'Putting tools away keeps everyone safe!' }
      ]
    },
    'money-budgeting': {
      bronze: [
        { title: 'Sort 4 Needs vs. Wants', outdoor: 'Spot 2 things we need (food, shoes) and 2 fun wants (toys) at a store.', indoor: 'Point out 2 Needs (healthy food, warm coat) and 2 Wants (candy, video game)!' },
        { title: 'Make a Save Jar', outdoor: 'Pick a fun goal to save coins for.', indoor: 'Decorate a jar or envelope labeled "SAVE" for your coins!' }
      ],
      silver: [
        { title: 'Count Coins Together', outdoor: 'Count spare change with a grown-up.', indoor: 'Sort pennies, nickels, dimes, and quarters with a grown-up!' },
        { title: 'Learn Save, Spend, Share', outdoor: 'Talk about how sharing helps others.', indoor: 'Name the 3 smart Scout money jobs: Save, Spend, and Share!' }
      ],
      gold: [
        { title: 'Play Pretend Camp Store', outdoor: 'Pretend to buy trail gear using play coins.', indoor: 'Play store with 3 priced items ($1, $2, $3) and count how much 2 items cost!' },
        { title: 'Share Something Kind', outdoor: 'Help drop off a donated book or toy.', indoor: 'Pick 1 outgrown toy or book to share with another kid!' }
      ],
      quiz: [
        { question: 'Which one is a "NEED" (something we must have)?', options: ['Healthy food and warm shoes', 'A giant pile of candy', 'A toy spaceship'], answerIndex: 0, explanation: 'Needs keep us healthy, safe, and warm!' },
        { question: 'What does putting coins in a SAVE jar help you do?', options: ['Buy something bigger later!', 'Lose your coins', 'Make them disappear'], answerIndex: 0, explanation: 'Saving a little bit at a time adds up fast!' },
        { question: 'What are the 3 smart Scout money buckets?', options: ['Save, Spend, and Share', 'Lose, Hide, and Forget', 'Only Spend'], answerIndex: 0, explanation: 'Saving, spending wisely, and sharing builds great habits!' }
      ]
    },
    'community-helper': {
      bronze: [
        { title: 'Do 2 Helpful Chores Without Being Asked', outdoor: 'Help water a plant or bring in mail with a grown-up.', indoor: 'Put away your shoes and tidy your toys without being asked!' },
        { title: 'Draw a Thank-You Picture', outdoor: 'Give a cheerful drawing to a neighbor or teacher.', indoor: 'Draw a bright Thank-You card for someone who helps you!' }
      ],
      silver: [
        { title: 'Share Outgrown Books or Toys', outdoor: 'Help drop off a donation with a grown-up.', indoor: 'Pick 2 toys or books you outgrew to donate to another child!' },
        { title: 'Log 2 Kind Deeds', outdoor: 'Log 2 helpful moments in your Field Logbook.', indoor: 'Tell your Field Logbook about 2 times you helped someone!' }
      ],
      gold: [
        { title: 'Be a Family Helper Hero', outdoor: 'Help sweep a porch or carry light groceries.', indoor: 'Help set the table, fold washcloths, or cheer up a sibling!' },
        { title: 'Say the Good Turn Motto', outdoor: 'Do one Good Turn outside today.', indoor: 'Say aloud: "Do a Good Turn Daily!"' }
      ],
      quiz: [
        { question: 'What is the famous Scout helping motto?', options: ['Do a Good Turn Daily!', 'Wait until next year', 'Never help'], answerIndex: 0, explanation: 'Doing one kind thing every day makes the world brighter!' },
        { question: 'Does a Good Turn cost money?', options: ['No—kindness and helping hands are free!', 'Yes, $100', 'Only on Fridays'], answerIndex: 0, explanation: 'Your time, smile, and helping hands are the best gifts!' },
        { question: 'Who can you help right at home today?', options: ['Parents, siblings, or pets!', 'Nobody', 'Only astronauts'], answerIndex: 0, explanation: 'Helping starts right at home!' }
      ]
    }
  };

  // Senior Scouts (Ages 12–14) bonus mastery prompt appended to tier tasks
  const SENIOR_CHALLENGE_NOTE = {
    bronze: 'Senior Mastery: Time yourself or teach this skill clearly to a younger scout or family member.',
    silver: 'Senior Mastery: Log exact measurements, observations, or a mini field report in your Logbook.',
    gold: 'Senior Mastery: Lead this activity independently and document one improvement you engineered.'
  };

  /**
   * Returns age-adapted tasks for a badge & tier without mutating the base badge IDs
   * (so progress stays linked cleanly if a child ages up from Junior -> Trail -> Senior!)
   */
  TC.data.getAdaptedTasks = function (badge, tierKey, ageDivision) {
    const baseTasks = (badge.tiers[tierKey] && badge.tiers[tierKey].tasks) || [];
    if (ageDivision === 'junior' && JUNIOR_OVERRIDES[badge.id] && JUNIOR_OVERRIDES[badge.id][tierKey]) {
      const overrides = JUNIOR_OVERRIDES[badge.id][tierKey];
      return baseTasks.map((t, idx) => {
        const ov = overrides[idx];
        if (!ov) return t;
        return Object.assign({}, t, {
          title: ov.title,
          outdoor: ov.outdoor,
          indoor: ov.indoor,
          // Keep logTarget gentle (1) for 6–8 year olds!
          logTarget: t.logTarget ? 1 : undefined
        });
      });
    }
    if (ageDivision === 'senior') {
      return baseTasks.map((t, idx) => {
        if (idx !== baseTasks.length - 1) return t;
        return Object.assign({}, t, {
          seniorNote: SENIOR_CHALLENGE_NOTE[tierKey] || SENIOR_CHALLENGE_NOTE.bronze
        });
      });
    }
    return baseTasks;
  };

  TC.data.getAdaptedQuiz = function (badge, ageDivision) {
    if (ageDivision === 'junior' && JUNIOR_OVERRIDES[badge.id] && JUNIOR_OVERRIDES[badge.id].quiz) {
      return JUNIOR_OVERRIDES[badge.id].quiz;
    }
    return badge.quiz;
  };
})(window.TrailCraft);
