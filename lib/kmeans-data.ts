export const DATA_POINTS = [
  { x: 2, y: 3 },    // 0
  { x: 2.5, y: 4 },  // 1
  { x: 3, y: 3.5 },  // 2
  { x: 8, y: 8 },    // 3
  { x: 9, y: 7.5 },  // 4
  { x: 8.5, y: 9 },  // 5
  { x: 5, y: 10 },   // 6
  { x: 4.5, y: 11 }, // 7
  { x: 6, y: 10.5 }, // 8
  { x: 14, y: 2 },   // 9
  { x: 15, y: 3 },   // 10
  { x: 13.5, y: 2.5 }, // 11
  { x: 7, y: 6 },    // 12
  { x: 11, y: 5 },   // 13
  { x: 4, y: 7 },    // 14
];

export const COLORS = {
  coral: '#E8593C',
  teal: '#1D9E75',
  amber: '#EF9F27',
  navy: '#0F1B2D',
  panel: '#1A2E4A',
  grid: '#1E3A5F',
  white: '#FFFFFF',
};

export const CLUSTER_COLORS = [COLORS.coral, COLORS.teal, COLORS.amber];
export const CLUSTER_NAMES = ['Budget Visitors', 'Loyal Regulars', 'High-Value Occasionals'];

// Iteration 0: initial centroids (random placement)
export const INIT_CENTROIDS = [
  { x: 4, y: 9 },   // Coral C1
  { x: 9, y: 6 },   // Teal C2
  { x: 11, y: 3 },  // Amber C3
];

// Iteration 1 assignments (with init centroids)
// C1(4,9), C2(9,6), C3(11,3)
export const ITER1_ASSIGNMENTS = [0, 0, 0, 1, 1, 1, 0, 0, 0, 2, 2, 2, 1, 2, 0];
// 0=Coral, 1=Teal, 2=Amber

// Centroids after iter 1 recalc
export const ITER1_CENTROIDS = [
  { x: 3.86, y: 7.0 },    // Coral: mean of pts 0,1,2,6,7,8,14
  { x: 8.125, y: 7.625 }, // Teal: mean of pts 3,4,5,12
  { x: 13.375, y: 3.125 },// Amber: mean of pts 9,10,11,13
];

// Iteration 2 assignments (with iter1 centroids)
// (6,10.5) switches from C1 to C2
export const ITER2_ASSIGNMENTS = [0, 0, 0, 1, 1, 1, 0, 0, 1, 2, 2, 2, 1, 2, 0];

// Centroids after iter 2 recalc
export const ITER2_CENTROIDS = [
  { x: 3.5, y: 6.42 },  // Coral: mean of pts 0,1,2,6,7,14
  { x: 7.7, y: 8.2 },   // Teal: mean of pts 3,4,5,8,12
  { x: 13.375, y: 3.125 }, // Amber: unchanged
];

// Iteration 3 assignments (pts 6,7 switch from C1 to C2)
export const ITER3_ASSIGNMENTS = [0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 1, 2, 0];

// Final centroids after convergence
export const FINAL_CENTROIDS = [
  { x: 2.875, y: 4.375 }, // Coral: mean of pts 0,1,2,14
  { x: 6.86, y: 8.86 },   // Teal: mean of pts 3,4,5,6,7,8,12
  { x: 13.375, y: 3.125 },// Amber: mean of pts 9,10,11,13
];

export const FINAL_ASSIGNMENTS = ITER3_ASSIGNMENTS;

// Elbow curve data
export const ELBOW_DATA = [
  { k: 1, wcss: 320 },
  { k: 2, wcss: 145 },
  { k: 3, wcss: 52 },
  { k: 4, wcss: 40 },
  { k: 5, wcss: 33 },
  { k: 6, wcss: 28 },
  { k: 7, wcss: 24 },
  { k: 8, wcss: 21 },
];

// Points that switch clusters each iteration (for highlighting)
export const ITER2_SWITCHES = [8]; // index 8 = (6,10.5) switches C1→C2
export const ITER3_SWITCHES = [6, 7]; // indices 6,7 = (5,10) and (4.5,11) switch C1→C2
