// Short report — Binary Search(very short)
//     Binary Search finds the position of a target value inside a sorted array by repeatedly halving the search interval.It runs in O(log n) time and
//     requires random access(arrays).Preconditions : array must be sorted(ascending or descending — algorithm adjusts).Common uses : lookups in sorted lists, lower / upper - bound(first / last occurrence), and binary - search - on - answer(optimization / search over monotonic predicates).

// Complexity

// Time: O(log n) (worst, average, best except trivial checks)
// Space: O(1) (iterative) or O(log n) recursion depth (recursive)
// Requires: sorted data, random access

#include <bits/stdc++.h>
using namespace std;

int binary_search_iterative(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> a = {1, 3, 4, 7, 9, 11, 13};
    int t = 7;
    int idx = binary_search_iterative(a, t);
    if (idx != -1) cout << "Found at index " << idx << '\n';
    else cout << "Not found\n";
    return 0;
}
