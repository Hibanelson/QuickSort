# QuickSort Demo

This project is a small frontend QuickSort demo built with plain HTML/CSS/JavaScript.

## What is QuickSort?
QuickSort is a divide-and-conquer sorting algorithm.
- Pick a pivot element.
- Partition remaining elements into smaller, equal, and larger.
- Recursively sort smaller and larger partitions.
- Join results.

### Implementation in this demo
- `quickSort(arr)` in `script.js` is recursive.
- Base case: array length 0 or 1.
- Pivot: middle element.
- Partitioning: `less`, `equal`, `greater` arrays.
- Recursion: `quickSort(less)` and `quickSort(greater)`.
- Combines: `[...sortedLess, ...equal, ...sortedGreater]`.
- No built-in `Array.prototype.sort()` used for main logic.

## How to run
1. Open `index.html` in a browser (or use live server).
2. Enter comma-separated numbers like `5, 2, 9, 1, 5, 6`.
3. Click **Sort**.
4. View original and sorted arrays.
5. Click **Clear** to reset.

## Input validation
- Rejects empty input.
- Rejects empty tokens (`1,,2` or `1, ,2`).
- Rejects invalid numbers (`a`, `1, b`).

## Time complexity
- Best: O(n log n) (balanced partitions)
- Average: O(n log n)
- Worst: O(n^2) (extreme unbalanced pivots, e.g., sorted input with poor pivot strategy)

## Space complexity
- Average stack space: O(log n)
- Worst stack space: O(n)
- Extra arrays used due to non-in-place partitioning: O(n)

## Comparison
### QuickSort vs MergeSort
- QuickSort time: average O(n log n), worst O(n^2).
- MergeSort time: always O(n log n).
- QuickSort space: O(log n) average (in-place partition or O(n) with arrays).
- MergeSort space: O(n).
- MergeSort is stable; QuickSort is not stable by default.
- Use QuickSort for average performance and in-memory speed; use MergeSort when stability and worst-case guarantees are needed.

### QuickSort vs HeapSort
- HeapSort time: always O(n log n).
- QuickSort average faster due to locality and fewer comparisons.
- HeapSort space: O(1) if array-based in-place.
- QuickSort space: O(log n) recursion.
- HeapSort is not stable; QuickSort can be stable with modifications.

### QuickSort vs JavaScript built-in `sort()`
- JS `sort()` often uses optimized hybrid approach (e.g., Timsort in some engines).
- `sort()` typically handles edge cases and stability better.
- QuickSort demo is educational and shows algorithm internals.
- For real projects, using built-in `sort()` is recommended unless custom ordering or learning algorithm behaviors.
