import { useState, useEffect, useCallback } from "react";

// ─── Seed data from spreadsheet ───────────────────────────────────────────────
const SEED_BEST_RUNS = [
  { id: "b1", store: "Grit", name: "1819", roast: "Light", temp: 206, grind: 10, method: "Chemex", water: 600, coffee: null, ratio: null, directions: "Grind on the course side of medium. Pour 120gm bloom. Stir vigorously. At 45s add 80gms until 600gms.", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b2", store: "J-Bird", name: "Vanilla One", roast: "Medium", temp: 203, grind: 9.3, method: "Chemex", water: 600, coffee: null, ratio: null, directions: "Grind course side of medium. Bloom 120gm. Stir vigorously. At 45s add 80gms → 360 (90,200,280,360,600).", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b3", store: "Grit", name: "Side Hustle", roast: "Medium", temp: 205, grind: 10, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, directions: "Grind course side medium 10. Bloom ~90gm. Stir vigorously. At 45s add 80gm → 420. Then full 600gms.", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b4", store: "Dynamite", name: "Mexican", roast: "Light", temp: 197, grind: 9.3, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, directions: "Bloom (100, 200, 280, 360, 600)", time: "6:30", rating: 9.8, notes: "Bitterness from previous run removed", recommendation: "Best run overall", isBestRun: true },
  { id: "b5", store: "J-Bird", name: "Betty", roast: "Medium", temp: 203, grind: 9, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, directions: "Bloom 120gm. Stir vigorously. At 45s add 80gms → 600 (90,200,280,360,480,520,600). Better with multiple pours.", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b6", store: "German Coffee", name: "#2 Camelly One", roast: "Medium", temp: 200, grind: 9.6, method: "Chemex", water: 600, coffee: 39, ratio: 16, directions: "Bloom 120gm. Stir vigorously. At 45s → 600 (90,200,280,360,600)", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b7", store: "J-Bird", name: "Sugar Cookie", roast: "Medium", temp: 203, grind: 9.6, method: "Chemex", water: 600, coffee: 38.6, ratio: 15.5, directions: "Bloom 100gm. Stir vigorously. At 45s → 600 (200,280,360,480,520,600). Also tried at 201°F.", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b8", store: "J-Bird", name: "El Salvador Fina Sugar Maples", roast: "Medium", temp: 203, grind: 9.6, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, directions: "100, 200, 280, 360", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b9", store: "Birch Coffee", name: "Mexico Chipas (toffee, lemon, peanut)", roast: "Medium", temp: 203, grind: 9.3, method: "Chemex", water: 600, coffee: 38.5, ratio: 16, directions: "Bloom 100... Long pour 250, 360, 440, 520, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b10", store: "Birch Coffee", name: "Black Magic", roast: "Medium", temp: 201, grind: 9.6, method: "Chemex", water: 600, coffee: 38.5, ratio: 16, directions: "Bloom 100... 200, 280, 360, 440, 520, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b11", store: "J-Bird", name: "Columbia Mania Juntas", roast: "Medium", temp: 203, grind: 9.6, method: "Chemex", water: 600, coffee: 38.5, ratio: 16, directions: "Bloom 100, 250, 360, 420, 460, 540, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b12", store: "J-Bird", name: "South Central", roast: "Medium", temp: 203, grind: 7.6, method: "Chemex", water: 600, coffee: 40, ratio: 16, directions: "Bloom to cover, stir ~20s (~90). At 45s: 250, 360, 420, 480, 520, 550, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b13", store: "J-Bird", name: "Brazil Fazenda IP", roast: "Medium", temp: 203, grind: 9.3, method: "Chemex", water: 600, coffee: 38.5, ratio: 15, directions: "Mason pour (80, 250, 360, 420, 500, 500, 600)", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b14", store: "J-Bird", name: "Tanzania Umi Peaberry", roast: "Medium", temp: 201, grind: 9.3, method: "Chemex", water: 600, coffee: 38.5, ratio: null, directions: "Betty pour", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b15", store: "J-Bird", name: "Mexico Puebla Chichiquila", roast: "Medium", temp: 200, grind: 9.3, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: "Bloom 100... 200, 280, 360, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b16", store: "J-Bird", name: "Brazil Serra Negra", roast: "Medium", temp: 203, grind: 9.6, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: "Bloom 100... 200, 280, 360, 440, 520, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b17", store: "Unknown", name: "Eagle Fang", roast: null, temp: 202, grind: 9.6, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: "Bloom 100... 200, 280, 360", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b18", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 200, grind: 7, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: "Best on finer side of medium. Dark chocolate notes. Bloom (90, 200, 280, 360, 600)", time: "5:00", rating: 9.4, notes: "Smooth and stronger than previous attempts. Best of all runs.", recommendation: "Try to bring out different notes. Best run.", isBestRun: true },
  { id: "b19", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 202, grind: 8.6, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b20", store: "J-Bird", name: "Peru Finca Ecologica", roast: null, temp: 203, grind: 9, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: "Bloom 100, 200, 280, 360, 440, 520, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b21", store: "Birch Coffee", name: "Black Magic v2", roast: "Medium", temp: 202, grind: 9.6, method: "Chemex", water: 600, coffee: 39, ratio: null, directions: "Bloom 100, 200, 280, 360, 600", time: null, rating: null, notes: "40gm is too high for this coffee", recommendation: null, isBestRun: true },
  { id: "b22", store: "J-Bird", name: "Colombia Los Naranjos", roast: "Medium", temp: 203, grind: 9.3, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: "Bloom 100, 200, 280, 360, 440, 520, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b23", store: "J-Bird", name: "Juniper", roast: "Medium", temp: 201, grind: 8.6, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: "Bloom 100, 200, 280, 360, 440, 520, 600", time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b24", store: "J-Bird", name: "Ethiopia Guji", roast: "Medium", temp: 203, grind: 9, method: "Chemex", water: null, coffee: null, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b25", store: "J-Bird", name: "Guatemala Huehuetenango", roast: "Medium", temp: 203, grind: 8.6, method: "Chemex", water: 600, coffee: 40, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b26", store: "J-Bird", name: "Brazil Oliverio", roast: "Medium", temp: 201, grind: 8.6, method: null, water: null, coffee: null, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b27", store: "J-Bird", name: "Honduras Marsala", roast: null, temp: 204, grind: 8.6, method: null, water: null, coffee: null, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b28", store: "J-Bird", name: "Mexico Triunfo", roast: "Medium", temp: 202, grind: 8.3, method: "Chemex", water: null, coffee: null, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b29", store: "J-Bird", name: "Mexico Chipas", roast: "Medium", temp: 203, grind: 8.3, method: "Chemex", water: 600, coffee: null, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
  { id: "b30", store: "J-Bird", name: "Colombian Cauca", roast: "Medium", temp: 202, grind: 9.3, method: "Chemex", water: 600, coffee: null, ratio: null, directions: null, time: null, rating: null, notes: null, recommendation: null, isBestRun: true },
];

const SEED_TRIALS = [
  { id: "t1", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 206, grind: 10, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 6, directions: "Bloom 100, stir. 200, 280, 420, 600. Drainage issues.", time: null, rating: 9, notes: "Delicate yet flavorful. Could be stronger.", recommendation: "Try not to disturb the bed on the bloom.", isBestRun: false },
  { id: "t2", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 206, grind: 11, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 7, directions: "100,200,280,360,440,520,600", time: null, rating: 6.5, notes: "Very mild and weak.", recommendation: "Water movement improved.", isBestRun: false },
  { id: "t3", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 205, grind: 9.7, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 5, directions: "92 bloom, 200, 280, 360, 440, 600", time: null, rating: 7.5, notes: "A bit weak still, but better.", recommendation: "Try finer grind ~9.0, watch drainage.", isBestRun: false },
  { id: "t4", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 205, grind: 9, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 6, directions: "Bloom (100, 212, 280, 360, 440, 600). Add drops before mellow drip.", time: null, rating: 9.5, notes: "Light but less weak. Smooth, decent drainage.", recommendation: "Try 38gm coffee to intensify taste.", isBestRun: false },
  { id: "t5", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 206, grind: 9, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 6, directions: "Bloom (100, 212, 280, 360, 440, 600). Drops before mellow drip.", time: null, rating: 9.7, notes: "Increased taste from last time. Small bitterness on finish.", recommendation: "Very, very good!", isBestRun: false },
  { id: "t6", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 206, grind: 8.7, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 6, directions: "Bloom (100, 212, 280, 360, 440, 600). Drops before mellow drip.", time: null, rating: 9, notes: "Slightly more bitterness.", recommendation: "Grind 9 is cleaner. Work from there.", isBestRun: false },
  { id: "t7", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 206, grind: 9, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 7, directions: "Bloom (100, 212, 280, 360, 440, 520, 600). Drops before mellow drip.", time: null, rating: 8.7, notes: "Greater complexity, but too much.", recommendation: "Try 3-pour. 4-pour was better.", isBestRun: false },
  { id: "t8", store: "J-Bird", name: "Cool Hand", roast: "Medium", temp: 206, grind: 9, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (100, 212, 280, 360, 600). Drops before mellow drip.", time: null, rating: 9.8, notes: "Best run overall. Best mix of complexity and taste.", recommendation: "Best run so far!", isBestRun: false },
  { id: "t9", store: "Lonelight", name: "Sombra", roast: "Dark", temp: 205, grind: 9.3, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (92, 200, 280, 360, 600). Drops before mellow drip.", time: null, rating: 5, notes: "Bitter with and without milk/agave.", recommendation: "Go much coarser. Lower temperature.", isBestRun: false },
  { id: "t10", store: "Grit", name: "1819", roast: "Light", temp: 205, grind: 10, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 5, directions: "Bloom (100, 200, 280, 360, 440, 600)", time: null, rating: 8, notes: "Small bitterness at the end without half & half.", recommendation: "Try 4-pour, reduce bloom to 90.", isBestRun: false },
  { id: "t11", store: "Grit", name: "1819", roast: "Light", temp: 205, grind: 10, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 4, directions: "Bloom (92, 200, 280, 600)", time: null, rating: 9.3, notes: "One less pour removed bitterness.", recommendation: "Best run by far.", isBestRun: false },
  { id: "t12", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 205, grind: 8.6, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (100, 200, 280, 360, 420)", time: null, rating: 8, notes: "A little weak. Emphasize apple/lemon notes.", recommendation: "Try grind 8.3.", isBestRun: false },
  { id: "t13", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 205, grind: 9.3, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 4, directions: "Bloom (100, 200, 280, 360)", time: null, rating: 8, notes: "A little weak.", recommendation: "Try grind 8.6.", isBestRun: false },
  { id: "t14", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 205, grind: 8, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (86, 200, 280, 360, 600)", time: null, rating: 9.2, notes: "Much better taste. Excellent drawdown.", recommendation: "Try a touch finer.", isBestRun: false },
  { id: "t15", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 205, grind: 7.6, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (90, 200, 280, 360, 600)", time: null, rating: 9.2, notes: "Similar to morning. Slightly stronger.", recommendation: "Try 7.3. Consider removing a pour.", isBestRun: false },
  { id: "t16", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 205, grind: 7.3, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (90, 200, 280, 360, 600)", time: "5:32", rating: 8.6, notes: "A little harsh. Drainage trouble on first pour.", recommendation: "Over-extracted. Try same grind at lower temp.", isBestRun: false },
  { id: "t17", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 203, grind: 7.3, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 4, directions: "Bloom (90, 200, 280, 600)", time: "5:19", rating: 8.6, notes: "Smooth. One less pour removed complexity.", recommendation: "Try 7.0 at 200°F.", isBestRun: false },
  { id: "t18", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 200, grind: 7, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 4, directions: "Bloom (90, 200, 280, 600)", time: "6:19", rating: 8.6, notes: "Smooth, very long drawdown.", recommendation: "Try 7.3 at lower temp with additional pour.", isBestRun: false },
  { id: "t19", store: "J-Bird", name: "Guatemala Wakan", roast: "Medium", temp: 201, grind: 7.3, method: "Chemex", water: 600, coffee: 40, ratio: 15, pours: 5, directions: "Bloom (90, 200, 280, 360, 600)", time: "5:00", rating: 9.4, notes: "Smooth and stronger. Definitely the best of all runs.", recommendation: "Best run. Work on nuances.", isBestRun: false },
  { id: "t20", store: "J-Bird", name: "South Central", roast: "Medium-Light", temp: 204, grind: 9, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 4, directions: "Bloom (90, 200, 280, 360, 600)", time: "5:30", rating: 9.7, notes: "Smooth, light, perfect first shot. Well balanced.", recommendation: "Amazing first run.", isBestRun: false },
  { id: "t21", store: "J-Bird", name: "South Central", roast: "Medium-Light", temp: 204, grind: 9, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 4, directions: "Bloom (90, 200, 280, 360, 600)", time: "5:30", rating: 9.7, notes: "Smooth, light, perfect. Well balanced.", recommendation: "Really good!", isBestRun: false },
  { id: "t22", store: "J-Bird", name: "South Central", roast: "Medium-Light", temp: 204, grind: 9, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 4, directions: "Bloom (90, 200, 280, 360, 600)", time: "5:20", rating: 9.7, notes: "Smooth, light, perfect.", recommendation: "Really good!", isBestRun: false },
  { id: "t23", store: "J-Bird", name: "South Central", roast: "Medium-Light", temp: 204, grind: 8.6, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 4, directions: "Bloom (90, 200, 280, 360, 600)", time: "5:59", rating: 9.8, notes: "Extra coffee added strength. Great with half & half.", recommendation: "Very good!", isBestRun: false },
  { id: "t24", store: "J-Bird", name: "South Central", roast: "Medium-Light", temp: 201, grind: 8.3, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 4, directions: "Bloom (90, 200, 280, 360, 600)", time: "6:20", rating: 9.8, notes: "Probably the best run. Try 37.5 vs 36.0 next time.", recommendation: null, isBestRun: false },
  { id: "t25", store: "Trager", name: "Mexican", roast: "Light", temp: 200, grind: 8, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 4, directions: "Bloom (90, 200, 280, 360, 600)", time: "5:26", rating: 7.6, notes: "A little bitter at the end.", recommendation: "Try coarser, maybe 9.0.", isBestRun: false },
  { id: "t26", store: "Trager", name: "Mexican", roast: "Light", temp: 200, grind: 8, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 4, directions: "Bloom (90, 200, 280, 360, 600)", time: "6:00", rating: 7, notes: "Bitter. Difficult drawdown, took too long.", recommendation: "Go coarser 9.6, reduce to 36.0gm, 3 pours.", isBestRun: false },
  { id: "t27", store: "Trager", name: "Mexican", roast: "Light", temp: 200, grind: 10, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 3, directions: "Bloom (100, 230, 600)", time: "4:37", rating: 8, notes: "Much less bitter.", recommendation: "Best run. Try 195°F with 37.5gm or 9.6.", isBestRun: false },
  { id: "t28", store: "Dynamite", name: "Mexican", roast: "Light", temp: 197, grind: 9, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 3, directions: "Bloom (100, 200, 280, 600)", time: "5:30", rating: 9.6, notes: "Bitterness removed.", recommendation: "Best so far. Maybe more coffee.", isBestRun: false },
  { id: "t29", store: "Dynamite", name: "Mexican", roast: "Light", temp: 197, grind: 9.3, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 3, directions: "Bloom (100, 200, 280, 360, 600)", time: "6:30", rating: 9.8, notes: "Bitterness removed.", recommendation: "Best run overall!", isBestRun: false },
  { id: "t30", store: "Dynamite", name: "Sumatra Mandheling", roast: "Light", temp: 197, grind: 9.3, method: "Chemex", water: 400, coffee: 25, ratio: 16, pours: 3, directions: "Bloom (92, 160, 200, 280, 400)", time: null, rating: 8, notes: "Decent first run.", recommendation: "Slightly bitter. Try 9.6.", isBestRun: false },
  { id: "t31", store: "Dynamite", name: "Sumatra Mandheling", roast: "Medium", temp: 197, grind: 9.6, method: "Chemex", water: 600, coffee: 36, ratio: 16.67, pours: 5, directions: "Bloom (smallest to cover, 200, 280, 360, 420, 600)", time: "6:15", rating: 9.4, notes: "Best run.", recommendation: null, isBestRun: false },
  { id: "t32", store: "J-Bird", name: "South Central", roast: "Medium", temp: 205, grind: 9.6, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (90, 180, 250, 390, 440, 520, 600)", time: null, rating: 9.6, notes: "Best run. Rich and perfecto.", recommendation: "Rich and perfecto!", isBestRun: false },
  { id: "t33", store: "J-Bird", name: "Colombia Cauca", roast: "Medium", temp: 202, grind: 9.6, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (100, 200, 280, 360, 600)", time: null, rating: 9.4, notes: "Small bitterness, but very good.", recommendation: null, isBestRun: false },
  { id: "t34", store: "J-Bird", name: "Honduras Finca El Justa", roast: "Medium", temp: 202, grind: 9.3, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 5, directions: "Bloom (90, 180, 250, 390, 440, 520, 600)", time: null, rating: 9.7, notes: "Best run. Very very good.", recommendation: "Very very good!", isBestRun: false },
  { id: "t35", store: "J-Bird", name: "Brazil Serra Negra", roast: "Medium", temp: 203, grind: 9.6, method: "Chemex", water: 600, coffee: 37.5, ratio: 16, pours: 4, directions: "Bloom (100, 200, 280, 360, 440)", time: null, rating: null, notes: "Best run, but drainage issues at this level.", recommendation: null, isBestRun: false },
];

const ALL_SEED = [...SEED_BEST_RUNS, ...SEED_TRIALS];
const STORAGE_KEY = "coffee-journal-v1";

// ─── Helpers ──────────────────────────────────────────────────────────────────
const ratingColor = (r) => {
  if (!r) return "#64748b";
  if (r >= 9.5) return "#22c55e";
  if (r >= 8.5) return "#3b82f6";
  if (r >= 7) return "#f59e0b";
  return "#ef4444";
};

const roastEmoji = (r) => {
  if (!r) return "☕";
  const l = r.toLowerCase();
  if (l.includes("light")) return "🌤";
  if (l.includes("dark")) return "🌑";
  return "⚡";
};

// ─── AI Advisor Component ─────────────────────────────────────────────────────
function AIAdvisor({ entry, onClose }) {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [asked, setAsked] = useState(false);

  const ask = useCallback(async () => {
    setLoading(true);
    setAsked(true);
    try {
      const prompt = `You are a coffee brewing expert. A user has this Chemex pour-over brew entry:
Coffee: ${entry.name} from ${entry.store}
Roast: ${entry.roast || "unknown"}
Water temp: ${entry.temp || "?"}°F
Grind: ${entry.grind || "?"}
Water: ${entry.water || "?"}gm | Coffee: ${entry.coffee || "?"}gm | Ratio: 1:${entry.ratio || "?"}
Directions: ${entry.directions || "none recorded"}
Time: ${entry.time || "not recorded"}
Rating: ${entry.rating || "not rated"}/10
Notes: ${entry.notes || "none"}
Recommendation: ${entry.recommendation || "none"}

Give 2-3 SPECIFIC, actionable suggestions to improve this brew. Be concise. Reference the actual numbers. Max 120 words.`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.find(b => b.type === "text")?.text || "No response.";
      setResponse(text);
    } catch {
      setResponse("Couldn't reach the advisor. Try again.");
    }
    setLoading(false);
  }, [entry]);

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 100,
      display: "flex", alignItems: "flex-end", justifyContent: "center",
    }}>
      <div style={{
        background: "#fff", borderRadius: "24px 24px 0 0", padding: "28px 24px 40px",
        width: "100%", maxWidth: 480, border: "1px solid #e2e8f0",
        boxShadow: "0 -8px 40px rgba(0,0,0,0.12)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div style={{ color: "#2563eb", fontSize: 11, fontFamily: "monospace", letterSpacing: 2, textTransform: "uppercase" }}>AI Brew Advisor</div>
            <div style={{ color: "#1e293b", fontSize: 17, fontWeight: 700, marginTop: 2 }}>{entry.name}</div>
          </div>
          <button onClick={onClose} style={{ background: "#eff6ff", border: "none", color: "#2563eb", borderRadius: 12, padding: "6px 14px", fontSize: 13, cursor: "pointer" }}>✕ Close</button>
        </div>

        {!asked ? (
          <button onClick={ask} style={{
            width: "100%", background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
            border: "none", borderRadius: 14, padding: "16px", color: "#fff",
            fontSize: 16, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5,
          }}>
            ✨ Get Brew Suggestions
          </button>
        ) : loading ? (
          <div style={{ color: "#2563eb", textAlign: "center", padding: "32px 0", fontSize: 15 }}>
            <div style={{ marginBottom: 8 }}>Analyzing your brew…</div>
            <div style={{ width: "100%", height: 2, background: "#dbeafe", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: "40%", background: "#3b82f6", borderRadius: 2, animation: "slide 1.2s infinite" }} />
            </div>
          </div>
        ) : (
          <div style={{
            background: "#eff6ff", borderRadius: 14, padding: "18px", color: "#1e3a5f",
            fontSize: 14, lineHeight: 1.65, whiteSpace: "pre-wrap",
          }}>
            {response}
          </div>
        )}
      </div>
      <style>{`@keyframes slide { 0%{transform:translateX(-100%)} 100%{transform:translateX(350%)} }`}</style>
    </div>
  );
}

// ─── Add/Edit Form ─────────────────────────────────────────────────────────────
function EntryForm({ entry, onSave, onCancel }) {
  const [form, setForm] = useState(entry || {
    id: `u${Date.now()}`, store: "", name: "", roast: "Medium",
    temp: 203, grind: 9, method: "Chemex", water: 600, coffee: 37.5,
    ratio: 16, directions: "", time: "", rating: null, notes: "", recommendation: "", isBestRun: false,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const inputStyle = {
    width: "100%", background: "#f8fafc", border: "1px solid #cbd5e1",
    borderRadius: 10, padding: "10px 12px", color: "#1e293b", fontSize: 15,
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle = { color: "#2563eb", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 4, display: "block" };

  return (
    <div style={{ padding: "0 0 40px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[["Store", "store"], ["Coffee Name", "name"]].map(([label, key]) => (
          <div key={key} style={{ gridColumn: key === "name" ? "1/-1" : undefined }}>
            <label style={labelStyle}>{label}</label>
            <input style={inputStyle} value={form[key] || ""} onChange={e => set(key, e.target.value)} />
          </div>
        ))}
        <div>
          <label style={labelStyle}>Roast</label>
          <select style={{ ...inputStyle }} value={form.roast || ""} onChange={e => set("roast", e.target.value)}>
            {["Light", "Medium-Light", "Medium", "Medium-Dark", "Dark"].map(r => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Method</label>
          <input style={inputStyle} value={form.method || ""} onChange={e => set("method", e.target.value)} />
        </div>
        {[["Temp (°F)", "temp"], ["Grind", "grind"], ["Water (gm)", "water"], ["Coffee (gm)", "coffee"]].map(([label, key]) => (
          <div key={key}>
            <label style={labelStyle}>{label}</label>
            <input type="number" step="0.1" style={inputStyle} value={form[key] || ""} onChange={e => set(key, parseFloat(e.target.value))} />
          </div>
        ))}
        <div>
          <label style={labelStyle}>Brew Time</label>
          <input style={inputStyle} placeholder="e.g. 5:30" value={form.time || ""} onChange={e => set("time", e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Rating (0–10)</label>
          <input type="number" step="0.1" min="0" max="10" style={inputStyle} value={form.rating || ""} onChange={e => set("rating", parseFloat(e.target.value))} />
        </div>
        <div style={{ gridColumn: "1/-1" }}>
          <label style={labelStyle}>Pour Directions</label>
          <textarea style={{ ...inputStyle, minHeight: 80, resize: "vertical" }} value={form.directions || ""} onChange={e => set("directions", e.target.value)} />
        </div>
        <div style={{ gridColumn: "1/-1" }}>
          <label style={labelStyle}>Tasting Notes</label>
          <textarea style={{ ...inputStyle, minHeight: 60, resize: "vertical" }} value={form.notes || ""} onChange={e => set("notes", e.target.value)} />
        </div>
        <div style={{ gridColumn: "1/-1" }}>
          <label style={labelStyle}>Recommendation</label>
          <input style={inputStyle} value={form.recommendation || ""} onChange={e => set("recommendation", e.target.value)} />
        </div>
        <div style={{ gridColumn: "1/-1", display: "flex", alignItems: "center", gap: 10 }}>
          <input type="checkbox" id="bestrun" checked={!!form.isBestRun} onChange={e => set("isBestRun", e.target.checked)}
            style={{ width: 18, height: 18, accentColor: "#3b82f6" }} />
          <label htmlFor="bestrun" style={{ color: "#1e293b", fontSize: 14 }}>Mark as Best Run 🏆</label>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <button onClick={onCancel} style={{ flex: 1, background: "#f1f5f9", border: "none", borderRadius: 12, padding: "14px", color: "#2563eb", fontSize: 15, cursor: "pointer" }}>Cancel</button>
        <button onClick={() => onSave(form)} style={{ flex: 2, background: "linear-gradient(135deg, #1d4ed8, #2563eb)", border: "none", borderRadius: 12, padding: "14px", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Save Entry</button>
      </div>
    </div>
  );
}

// ─── Entry Card ────────────────────────────────────────────────────────────────
function EntryCard({ entry, onEdit, onDelete, onAI }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={{
      background: entry.isBestRun ? "#eff6ff" : "#fff",
      border: `1px solid ${entry.isBestRun ? "#93c5fd" : "#e2e8f0"}`,
      borderRadius: 16, marginBottom: 12, overflow: "hidden",
      boxShadow: entry.isBestRun ? "0 2px 12px rgba(59,130,246,0.12)" : "0 1px 4px rgba(0,0,0,0.06)",
    }}>
      <div onClick={() => setExpanded(e => !e)} style={{ padding: "16px 18px", cursor: "pointer" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 16 }}>{roastEmoji(entry.roast)}</span>
              <span style={{ color: "#1e293b", fontWeight: 700, fontSize: 16, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{entry.name}</span>
              {entry.isBestRun && <span style={{ background: "#dbeafe", color: "#1d4ed8", fontSize: 10, padding: "2px 8px", borderRadius: 20, whiteSpace: "nowrap", letterSpacing: 1 }}>BEST</span>}
            </div>
            <div style={{ color: "#2563eb", fontSize: 13 }}>{entry.store} · {entry.roast || "?"} Roast</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, marginLeft: 12 }}>
            {entry.rating && (
              <div style={{ background: ratingColor(entry.rating), color: "#fff", fontWeight: 800, fontSize: 15, borderRadius: 10, padding: "3px 10px", minWidth: 44, textAlign: "center" }}>
                {entry.rating}
              </div>
            )}
            <div style={{ color: "#94a3b8", fontSize: 16 }}>{expanded ? "▲" : "▼"}</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, marginTop: 10, flexWrap: "wrap" }}>
          {[
            ["🌡", `${entry.temp || "?"}°F`],
            ["⚙️", `Grind ${entry.grind || "?"}`],
            ["💧", `${entry.water || "?"}gm`],
            ["⚖️", `${entry.coffee || "?"}gm coffee`],
            ...(entry.time ? [["⏱", entry.time]] : []),
          ].map(([icon, val], i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, color: "#64748b", fontSize: 12 }}>
              <span>{icon}</span><span>{val}</span>
            </div>
          ))}
          {entry.water && entry.coffee && (
            <div style={{
              display: "flex", alignItems: "center", gap: 4,
              background: "#eff6ff", border: "1px solid #bfdbfe",
              borderRadius: 8, padding: "2px 8px",
            }}>
              <span style={{ fontSize: 12 }}>⚗️</span>
              <span style={{ color: "#1d4ed8", fontSize: 12, fontWeight: 700, fontFamily: "monospace" }}>
                1:{(entry.water / entry.coffee).toFixed(1)}
              </span>
            </div>
          )}
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: "1px solid #e2e8f0", padding: "14px 18px 18px" }}>
          {entry.directions && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: "#2563eb", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 6 }}>Pour Directions</div>
              <div style={{ color: "#334155", fontSize: 13, lineHeight: 1.6, background: "#f8fafc", borderRadius: 10, padding: "10px 12px" }}>{entry.directions}</div>
            </div>
          )}
          {entry.notes && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: "#2563eb", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 6 }}>Tasting Notes</div>
              <div style={{ color: "#334155", fontSize: 13, lineHeight: 1.6 }}>{entry.notes}</div>
            </div>
          )}
          {entry.recommendation && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ color: "#2563eb", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 6 }}>Next Time</div>
              <div style={{ color: "#1d4ed8", fontSize: 13, lineHeight: 1.6, fontStyle: "italic" }}>→ {entry.recommendation}</div>
            </div>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => onAI(entry)} style={{ flex: 1, background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 10, padding: "10px", color: "#2563eb", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>✨ AI Tips</button>
            <button onClick={() => onEdit(entry)} style={{ flex: 1, background: "#f8fafc", border: "none", borderRadius: 10, padding: "10px", color: "#475569", fontSize: 13, cursor: "pointer" }}>✏️ Edit</button>
            <button onClick={() => onDelete(entry.id)} style={{ background: "#f8fafc", border: "none", borderRadius: 10, padding: "10px 14px", color: "#94a3b8", fontSize: 13, cursor: "pointer" }}>🗑</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Stats Panel ───────────────────────────────────────────────────────────────
function StatsPanel({ entries }) {
  const rated = entries.filter(e => e.rating);
  const avgRating = rated.length ? (rated.reduce((s, e) => s + e.rating, 0) / rated.length).toFixed(1) : "—";
  const topEntry = rated.sort((a, b) => b.rating - a.rating)[0];
  const stores = [...new Set(entries.map(e => e.store).filter(Boolean))];
  const bestRuns = entries.filter(e => e.isBestRun).length;

  const statBox = (label, value, sub) => (
    <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 14, padding: "14px", textAlign: "center", flex: 1 }}>
      <div style={{ color: "#1d4ed8", fontSize: 22, fontWeight: 800 }}>{value}</div>
      <div style={{ color: "#2563eb", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", fontFamily: "monospace", marginTop: 4 }}>{label}</div>
      {sub && <div style={{ color: "#64748b", fontSize: 11, marginTop: 2 }}>{sub}</div>}
    </div>
  );

  return (
    <div style={{ padding: "16px 0" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        {statBox("Total Brews", entries.length)}
        {statBox("Avg Rating", avgRating)}
        {statBox("Best Runs", bestRuns)}
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        {statBox("Stores", stores.length)}
        {topEntry && statBox("Top Rated", topEntry.rating, topEntry.name.substring(0, 18))}
      </div>

      <div style={{ color: "#2563eb", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 10 }}>Stores Explored</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {stores.map(s => (
          <div key={s} style={{ background: "#dbeafe", color: "#1d4ed8", padding: "5px 12px", borderRadius: 20, fontSize: 13 }}>{s}</div>
        ))}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [entries, setEntries] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("journal"); // journal | stats | add
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | best | trials
  const [editEntry, setEditEntry] = useState(null);
  const [aiEntry, setAIEntry] = useState(null);
  const [sortBy, setSortBy] = useState("rating");

  // ── Load from storage on mount ──
  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get(STORAGE_KEY);
        if (result?.value) {
          setEntries(JSON.parse(result.value));
        } else {
          // First time: seed from spreadsheet
          await window.storage.set(STORAGE_KEY, JSON.stringify(ALL_SEED));
          setEntries(ALL_SEED);
        }
      } catch {
        setEntries(ALL_SEED);
      }
      setLoaded(true);
    })();
  }, []);

  const persist = async (data) => {
    setEntries(data);
    try { await window.storage.set(STORAGE_KEY, JSON.stringify(data)); } catch {}
  };

  const saveEntry = async (form) => {
    const next = editEntry
      ? entries.map(e => e.id === form.id ? form : e)
      : [...entries, form];
    await persist(next);
    setEditEntry(null);
    setTab("journal");
  };

  const deleteEntry = async (id) => {
    if (!window.confirm("Delete this brew entry?")) return;
    await persist(entries.filter(e => e.id !== id));
  };

  const filtered = entries
    .filter(e => filter === "all" ? true : filter === "best" ? e.isBestRun : !e.isBestRun)
    .filter(e => {
      const q = search.toLowerCase();
      return !q || e.name?.toLowerCase().includes(q) || e.store?.toLowerCase().includes(q) || e.notes?.toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "name") return (a.name || "").localeCompare(b.name || "");
      if (sortBy === "store") return (a.store || "").localeCompare(b.store || "");
      return 0;
    });

  if (!loaded) return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ color: "#2563eb", fontSize: 16, fontFamily: "monospace" }}>Loading your brews…</div>
    </div>
  );

  const NAV = [
    { id: "journal", label: "Journal", icon: "📖" },
    { id: "stats", label: "Stats", icon: "📊" },
    { id: "add", label: "New Brew", icon: "＋" },
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", maxWidth: 480, margin: "0 auto", fontFamily: "'SF Pro Display', -apple-system, sans-serif", color: "#1e293b" }}>
      {/* Header */}
      <div style={{
        background: "#fff",
        padding: "52px 20px 20px", position: "sticky", top: 0, zIndex: 10,
        borderBottom: "1px solid #e2e8f0",
        boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{ fontSize: 28 }}>☕</div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, color: "#1e293b" }}>Brew Journal</div>
            <div style={{ fontSize: 12, color: "#2563eb", fontFamily: "monospace", letterSpacing: 1 }}>{entries.length} RECIPES · CHEMEX SERIES</div>
          </div>
        </div>
        {tab === "journal" && (
          <>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search coffees, stores, notes…"
              style={{ width: "100%", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 12, padding: "11px 14px", color: "#1e293b", fontSize: 15, outline: "none", boxSizing: "border-box" }}
            />
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              {["all", "best", "trials"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  flex: 1, background: filter === f ? "#2563eb" : "#f1f5f9",
                  border: "none", borderRadius: 10, padding: "8px", color: filter === f ? "#fff" : "#64748b",
                  fontSize: 13, cursor: "pointer", fontWeight: filter === f ? 700 : 400,
                  transition: "all 0.15s",
                }}>
                  {f === "all" ? "All" : f === "best" ? "🏆 Best Runs" : "🔬 Trials"}
                </button>
              ))}
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 10, padding: "8px", color: "#64748b", fontSize: 12, cursor: "pointer", outline: "none" }}>
                <option value="rating">Rating</option>
                <option value="name">Name</option>
                <option value="store">Store</option>
              </select>
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "16px 20px 100px" }}>
        {tab === "journal" && (
          <>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 14, fontFamily: "monospace" }}>{filtered.length} of {entries.length} brews</div>
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", color: "#94a3b8", padding: "60px 0", fontSize: 16 }}>No brews found ☕</div>
            )}
            {filtered.map(e => (
              <EntryCard key={e.id} entry={e} onEdit={entry => { setEditEntry(entry); setTab("add"); }} onDelete={deleteEntry} onAI={setAIEntry} />
            ))}
          </>
        )}
        {tab === "stats" && <StatsPanel entries={entries} />}
        {tab === "add" && (
          <>
            <div style={{ color: "#2563eb", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 18 }}>
              {editEntry ? "✏️ Edit Entry" : "＋ New Brew Entry"}
            </div>
            <EntryForm entry={editEntry} onSave={saveEntry} onCancel={() => { setEditEntry(null); setTab("journal"); }} />
          </>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 480, background: "#fff",
        borderTop: "1px solid #e2e8f0", display: "flex", zIndex: 20,
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        boxShadow: "0 -2px 12px rgba(0,0,0,0.06)",
      }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => { if (n.id === "add") setEditEntry(null); setTab(n.id); }} style={{
            flex: 1, background: "none", border: "none", padding: "14px 0 12px",
            color: tab === n.id ? "#2563eb" : "#94a3b8", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            transition: "color 0.15s",
          }}>
            <span style={{ fontSize: n.id === "add" ? 22 : 18 }}>{n.icon}</span>
            <span style={{ fontSize: 10, letterSpacing: 0.5, fontFamily: "monospace", textTransform: "uppercase" }}>{n.label}</span>
          </button>
        ))}
      </div>

      {/* AI Modal */}
      {aiEntry && <AIAdvisor entry={aiEntry} onClose={() => setAIEntry(null)} />}
    </div>
  );
}
