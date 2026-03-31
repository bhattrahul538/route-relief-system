const graph = {
  ReliefCenter: {
    VillageA: 4,
    VillageB: 2
  },

  VillageA: {
    ReliefCenter: 4,
    VillageB: 1,
    VillageC: 5
  },

  VillageB: {
    ReliefCenter: 2,
    VillageA: 1,
    VillageC: 8,
    VillageD: 10
  },

  VillageC: {
    VillageA: 5,
    VillageB: 8,
    VillageD: 2,
    SafeZone: 6
  },

  VillageD: {
    VillageB: 10,
    VillageC: 2,
    SafeZone: 3
  },

  SafeZone: {
    VillageC: 6,
    VillageD: 3
  }
};

module.exports = graph;