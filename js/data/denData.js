/* Simulated Kid-Safe Virtual Den Data */
(function (TC) {
  TC.data.PRESET_REACTIONS = [
    { id: 'awesome', label: 'Awesome patch!' },
    { id: 'waytogo', label: 'Way to go!' },
    { id: 'legend', label: 'Trail legend!' },
    { id: 'keepgoing', label: 'Keep exploring!' }
  ];

  TC.data.DEFAULT_DEN = {
    name: 'Timber Wolf Den #4',
    inviteCode: 'PINE7K',
    weeklyQuest: {
      title: 'Den Expedition: Earn 12 Patches Together',
      target: 12,
      baseProgress: 7
    },
    members: [
      {
        id: 'm-1',
        username: 'CedarHawk12',
        rank: 'Tracker',
        patches: 9,
        xp: 1120,
        recentPatch: 'Plane Spotter (Silver)',
        avatar: { hat: 'ranger', neckerchief: '#D46B23', shirt: '#2F5D3A', skin: '#E0AC69', hair: '#3B281E' },
        reactions: { awesome: 3, waytogo: 2, legend: 1, keepgoing: 1 }
      },
      {
        id: 'm-2',
        username: 'RiverOtter8',
        rank: 'Scout Pup',
        patches: 5,
        xp: 640,
        recentPatch: 'Knot Tyer (Bronze)',
        avatar: { hat: 'cap', neckerchief: '#1D566E', shirt: '#C9B38C', skin: '#8D5524', hair: '#1C1A18' },
        reactions: { awesome: 2, waytogo: 4, legend: 0, keepgoing: 2 }
      },
      {
        id: 'm-3',
        username: 'SummitFox21',
        rank: 'Pathfinder',
        patches: 15,
        xp: 1840,
        recentPatch: 'Junior Coder (Gold)',
        avatar: { hat: 'beanie', neckerchief: '#8A3B28', shirt: '#233B5D', skin: '#F1C27D', hair: '#6B3E26' },
        reactions: { awesome: 5, waytogo: 3, legend: 4, keepgoing: 1 }
      },
      {
        id: 'm-4',
        username: 'AcornRanger7',
        rank: 'Scout Pup',
        patches: 4,
        xp: 480,
        recentPatch: 'Trail Snack Chef (Bronze)',
        avatar: { hat: 'boonie', neckerchief: '#4B6429', shirt: '#4B5563', skin: '#C68642', hair: '#2A1D15' },
        reactions: { awesome: 1, waytogo: 2, legend: 1, keepgoing: 3 }
      }
    ]
  };
})(window.TrailCraft);
