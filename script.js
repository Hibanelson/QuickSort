const input = document.getElementById('numbers-input');
const sortBtn = document.getElementById('sort-btn');
const clearBtn = document.getElementById('clear-btn');
const errorEl = document.getElementById('error');
const originalOutput = document.getElementById('original-output');
const sortedOutput = document.getElementById('sorted-output');

// QuickSort algorithm implementation (non-mutating, pure for the input array)
// QuickSort summary: choose pivot, partition, and recurse on left/right.

/**
 * Recursively sorts numbers using QuickSort.
 * - time: O(n log n) average, O(n^2) worst
 * - space: O(log n) call stack average
 *
 * @param {number[]} arr - input array to sort (not mutated)
 * @returns {number[]} new sorted array
 */
function quickSort(arr) {
  // Base case: empty or single-element array is already sorted
  if (arr.length <= 1) {
    return arr.slice(); // return shallow copy for no side effects
  }

  // Choose pivot as middle item for simplicity
  const pivotIndex = Math.floor(arr.length / 2);
  const pivot = arr[pivotIndex];

  // Partition into less, equal, greater arrays
  const less = [];
  const equal = [];
  const greater = [];

  for (let i = 0; i < arr.length; i++) {
    const value = arr[i];
    if (value < pivot) {
      less.push(value);
    } else if (value > pivot) {
      greater.push(value);
    } else {
      equal.push(value);
    }
  }

  // Recursive calls: sort smaller partitions
  const sortedLess = quickSort(less);
  const sortedGreater = quickSort(greater);

  // Combine results: left, equal, right
  return [...sortedLess, ...equal, ...sortedGreater];
}

/**
 * Parse input text into number array. Validates:
 * - non-empty input
 * - no empty items around commas
 * - each token is a valid finite number
 */
function parseNumbers(text) {
  if (!text || text.trim() === '') {
    throw new Error('Please enter numbers in comma-separated format.');
  }

  const tokens = text.split(',').map((token) => token.trim());

  if (tokens.some((token) => token === '')) {
    throw new Error('Empty values detected. Remove extra commas or spaces.');
  }

  const numbers = tokens.map((token) => {
    const value = Number(token);
    if (!Number.isFinite(value)) {
      throw new Error(`Invalid number: "${token}"`);
    }
    return value;
  });

  return numbers;
}

function renderError(message) {
  errorEl.textContent = message;
}

function clearResults() {
  originalOutput.textContent = '(not sorted yet)';
  sortedOutput.textContent = '(not sorted yet)';
  renderError('');
}

sortBtn.addEventListener('click', () => {
  renderError('');
  originalOutput.textContent = '(not sorted yet)';
  sortedOutput.textContent = '(not sorted yet)';

  try {
    const arr = parseNumbers(input.value);
    originalOutput.textContent = JSON.stringify(arr);

    const sorted = quickSort(arr); // non-destructive
    sortedOutput.textContent = JSON.stringify(sorted);
  } catch (err) {
    clearResults();
    renderError(err.message);
  }
});

clearBtn.addEventListener('click', () => {
  input.value = '';
  clearResults();
});

// Initialize empty state
clearResults();
