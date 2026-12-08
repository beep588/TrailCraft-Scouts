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
      baseProgress: 0
    },
    members: []
  };
})(window.TrailCraft);
