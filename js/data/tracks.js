/* 8 Adventure Tracks, Palettes & Logbook Tags */
(function (TC) {
  TC.data.AGE_DIVISIONS = [
    { id: 'junior', label: 'Junior Scouts', ages: 'Ages 6–8', motto: 'Explore & Discover' },
    { id: 'trail', label: 'Trail Scouts', ages: 'Ages 9–11', motto: 'Build & Lead' },
    { id: 'senior', label: 'Senior Scouts', ages: 'Ages 12–14', motto: 'Master & Mentor' }
  ];

  TC.data.TIERS = [
    { id: 'bronze', label: 'Bronze', stars: 1, xp: 100 },
    { id: 'silver', label: 'Silver', stars: 2, xp: 150 },
    { id: 'gold', label: 'Gold', stars: 3, xp: 250 }
  ];

  TC.data.LOG_TAGS = [
    { tag: '#biking', label: 'Biking' },
    { tag: '#birding', label: 'Birding' },
    { tag: '#fishing', label: 'Fishing' },
    { tag: '#coding', label: 'Coding' },
    { tag: '#cooking', label: 'Cooking' },
    { tag: '#knots', label: 'Knots' },
    { tag: '#fitness', label: 'Fitness' },
    { tag: '#aviation', label: 'Aviation' },
    { tag: '#camping', label: 'Camping' },
    { tag: '#nature', label: 'Nature' },
    { tag: '#maker', label: 'Maker' },
    { tag: '#service', label: 'Service' }
  ];

  TC.data.TRACKS = [
    {
      id: 'camp-trail',
      name: 'Camp & Trail',
      shortName: 'Camp & Trail',
      description: 'Knots, shelters, navigation, and stewardship anywhere you roam.',
      palette: { fabric: '#255238', accent: '#D87424', field: '#EBF2E7', ink: '#173623' }
    },
    {
      id: 'fishing-water',
      name: 'Fishing & Water',
      shortName: 'Fishing & Water',
      description: 'Angling basics, rigs, tides, weather, and smart water safety.',
      palette: { fabric: '#1D566E', accent: '#E09F3E', field: '#E4F1F6', ink: '#12394A' }
    },
    {
      id: 'wildlife-nature',
      name: 'Wildlife & Nature',
      shortName: 'Wildlife & Nature',
      description: 'Birds, animal tracks, bugs, constellations, and local trees.',
      palette: { fabric: '#4B6429', accent: '#C98A2C', field: '#EFF4E4', ink: '#2F4017' }
    },
    {
      id: 'aviation-space',
      name: 'Aviation & Space',
      shortName: 'Aviation & Space',
      description: 'Aircraft spotting, gliders, rocketry, and wind science.',
      palette: { fabric: '#233B5D', accent: '#D96B27', field: '#E7EEF7', ink: '#15253D' }
    },
    {
      id: 'stem-maker',
      name: 'STEM & Maker',
      shortName: 'STEM & Maker',
      description: 'Coding, circuits, woodworking, 3D building, and secret codes.',
      palette: { fabric: '#6E3B2B', accent: '#D89728', field: '#F6ECE7', ink: '#4A2418' }
    },
    {
      id: 'fitness-grit',
      name: 'Fitness & Grit',
      shortName: 'Fitness & Grit',
      description: 'Biking, daily athletics, first aid readiness, and board balance.',
      palette: { fabric: '#8A3B28', accent: '#E29E2B', field: '#F8ECE8', ink: '#5C2316' }
    },
    {
      id: 'camp-kitchen',
      name: 'Camp Kitchen',
      shortName: 'Camp Kitchen',
      description: 'Trail snacks, hearty breakfasts, stove safety, and hydration.',
      palette: { fabric: '#9E541B', accent: '#2D6A4F', field: '#FAF0E4', ink: '#61320D' }
    },
    {
      id: 'life-service',
      name: 'Life Skills & Service',
      shortName: 'Life & Service',
      description: 'Citizenship, hand tools, smart budgeting, and helping neighbors.',
      palette: { fabric: '#3F4B56', accent: '#C87D28', field: '#ECEFF2', ink: '#252E36' }
    }
  ];

  TC.data.getTrackById = function (id) {
    return TC.data.TRACKS.find((t) => t.id === id) || TC.data.TRACKS[0];
  };
})(window.TrailCraft);
