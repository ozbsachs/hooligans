/* Lose My Tempura • v2 paytable, hundredths of one base play. */
(function (root) {
  'use strict';
  const config = Object.freeze({
    maxWinX: 5000, columns: 6, rows: 5, threshold: [8, 10, 12, 15], spins: 8,
    pays: {
      '10': [29, 58, 116, 232],
      J: [36, 73, 145, 290],
      Q: [44, 87, 174, 348],
      K: [58, 116, 232, 464],
      A: [73, 145, 290, 580],
      ramen: [145, 290, 580, 1160],
      dumpling: [116, 232, 464, 928],
      rice: [218, 435, 870, 1740],
      tempura: [290, 725, 1450, 2900],
    },
    ranks: ['10','J','Q','K','A','ramen','dumpling','rice','tempura'],
    values: [2,3,4,5,10,15,20,25,50,75,100,250],
  });
  root.TempuraConfig = config;
  if (typeof module !== 'undefined') module.exports = config;
})(globalThis);