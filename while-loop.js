// mixed_juices.js

// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  let time = 0;
  switch (name) {
    case 'Pure Strawberry Joy': {
        time = 0.5; 
        break;
    }
    case 'Energizer': 
    case 'Green Garden': {
        time = 1.5; 
        break;
    }
    case 'Tropical Island': {
        time = 3; 
        break;
    }
    case 'All or Nothing': {
        time = 5; 
        break;
    }
    default: time = 2.5;
  }
  return time;
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let wedges = 0;
  let i = 0;
  
  while (wedges < wedgesNeeded && i < limes.length) {
    switch (limes[i]) {
        case 'small': {
            wedges += 6;
            break;
        }
        case 'medium': {
            wedges += 8;
            break;
        }
        case 'large': {
            wedges += 10;
            break;
        }
        default: wedges += 0;
    }
    i++;
  }
  return i;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  while (timeLeft > 0) {
    timeLeft -= timeToMixJuice(orders[0]);
    orders.shift();
  }
  return orders;
}


// Task 1
console.log(timeToMixJuice('Tropical Island')); // => 3
console.log(timeToMixJuice('Berries & Lime')); // => 2.5

// Task 2
console.log(limesToCut(25, ['small', 'small', 'large', 'medium', 'small'])); // => 4

// Task 3
console.log(remainingOrders(5, ['Energizer', 'All or Nothing', 'Green Garden']));
// => ['Green Garden']