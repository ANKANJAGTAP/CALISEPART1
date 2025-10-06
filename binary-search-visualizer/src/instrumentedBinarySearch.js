export function instrumentedBinarySearch(arr, x) {
const events = [];
let low = 0, high = arr.length - 1;
let comparisons = 0;


events.push({ type: 'init', low, high, mid: null, comparedValue: null, action: null, comparisonsSoFar: comparisons });


while (low <= high) {
const mid = Math.floor((low + high) / 2);
comparisons += 1;


// record comparison
events.push({ type: 'compare', low, high, mid, comparedValue: arr[mid], action: null, comparisonsSoFar: comparisons });


if (arr[mid] === x) {
events.push({ type: 'found', low, high, mid, comparedValue: arr[mid], action: 'mid==target', comparisonsSoFar: comparisons });
return { index: mid, events };
} else if (arr[mid] < x) {
events.push({ type: 'move', low, high, mid, comparedValue: arr[mid], action: 'mid<target', comparisonsSoFar: comparisons });
low = mid + 1;
} else {
events.push({ type: 'move', low, high, mid, comparedValue: arr[mid], action: 'mid>target', comparisonsSoFar: comparisons });
high = mid - 1;
}
}


events.push({ type: 'finish', low, high, mid: null, comparedValue: null, action: 'not_found', comparisonsSoFar: comparisons });
return { index: -1, events };
}