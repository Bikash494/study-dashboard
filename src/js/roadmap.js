/**
 * 80-Day Study Roadmap Data
 * Target: 30 LPA at Product Companies
 * Profile: 5yr Java + Spring Boot + DevOps (K8s) | LeetCode: 80 done | 4 hrs/day
 */

export const PHASES = [
  {
    id: 'phase1',
    name: 'Phase 1: DSA Foundation',
    icon: '🏗️',
    days: [1, 25],
    color: '#3b82f6',
    goal: 'Build rock-solid DSA base. Pattern recognition is EVERYTHING.',
    why: 'Product companies test problem-solving FIRST. Even with 5yr exp, DSA is the gatekeeper round. You must pass this to even get to system design.',
  },
  {
    id: 'phase2',
    name: 'Phase 2: Advanced DSA + Java',
    icon: '🌳',
    days: [26, 50],
    color: '#06b6d4',
    goal: 'Master trees, graphs, DP + become a Java internals expert.',
    why: 'Senior roles need BOTH algorithmic thinking AND deep language knowledge. Knowing WHY HashMap works in O(1) separates seniors from juniors.',
  },
  {
    id: 'phase3',
    name: 'Phase 3: System Design + LLD',
    icon: '🏛️',
    days: [51, 65],
    color: '#22c55e',
    goal: 'Design scalable systems + write clean low-level code.',
    why: 'This is WHERE THE MONEY IS. System Design rounds at 30 LPA+ companies are make-or-break. They want architects, not just coders.',
  },
  {
    id: 'phase4',
    name: 'Phase 4: Mock + Company Prep',
    icon: '🎯',
    days: [66, 80],
    color: '#ef4444',
    goal: 'Simulate real interviews. Build confidence. Nail behavioral rounds.',
    why: 'You won\'t rise to the occasion — you\'ll fall to your level of preparation. Practice under pressure.',
  },
];

export const ROADMAP = [
  // ═══════════════════════════════════════════
  // PHASE 1: DSA FOUNDATION (Day 1-25)
  // ═══════════════════════════════════════════
  {
    day: 1, week: 1, phase: 'phase1',
    topic: 'Arrays & Hashing — Basics',
    subtopic: 'Two Sum, Contains Duplicate',
    study: [
      { type: 'concept', title: 'How arrays work in memory (contiguous blocks)', duration: 30,
        why: 'Understanding memory layout helps you reason about cache performance — interviewers love this at senior level.' },
      { type: 'concept', title: 'HashMap internals: hashing, buckets, collisions', duration: 30,
        why: 'Java HashMap is asked in EVERY interview. Know the O(1) average, O(n) worst case, and WHY.' },
      { type: 'code', title: 'Two Sum (LeetCode #1)', difficulty: 'Easy', duration: 30,
        pattern: 'Hash Map Lookup',
        approach: 'Store complement in HashMap as you iterate. One pass. O(n) time, O(n) space.',
        code: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int complement = target - nums[i];
        if (map.containsKey(complement)) {
            return new int[] { map.get(complement), i };
        }
        map.put(nums[i], i);
    }
    return new int[] {};
}`,
        why: 'THE most asked warm-up question. Pattern: use a map to avoid nested loops.' },
      { type: 'code', title: 'Contains Duplicate (LeetCode #217)', difficulty: 'Easy', duration: 20,
        pattern: 'Hash Set',
        approach: 'Add to HashSet. If add returns false, duplicate found.',
        code: `public boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int num : nums) {
        if (!seen.add(num)) return true;
    }
    return false;
}`,
        why: 'Tests trade-offs: sorting O(n log n) vs HashSet O(n) space. Discuss both in interviews.' },
      { type: 'interview', title: 'Q: What\'s the time complexity of HashMap.get()?', duration: 15,
        answer: 'O(1) average, O(n) worst case. Average because hash function distributes evenly. Worst case when all keys collide. Java 8+ converts long buckets to trees → O(log n) worst.',
        why: 'Follow-up: "When would you use TreeMap instead?" → When you need sorted keys or guaranteed O(log n).' },
    ],
    totalMinutes: 125,
    problems: ['Two Sum', 'Contains Duplicate'],
  },
  {
    day: 2, week: 1, phase: 'phase1',
    topic: 'Arrays & Hashing — Grouping',
    subtopic: 'Valid Anagram, Group Anagrams',
    study: [
      { type: 'concept', title: 'Character frequency counting patterns', duration: 20,
        why: 'Anagram problems appear disguised in many forms. Master the pattern once, solve 10+ variants.' },
      { type: 'code', title: 'Valid Anagram (LeetCode #242)', difficulty: 'Easy', duration: 25,
        pattern: 'Frequency Counter',
        approach: 'Count char frequencies in both strings. Compare. O(n) time.',
        code: `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) {
        if (c != 0) return false;
    }
    return true;
}`,
        why: 'Array of 26 ints is faster than HashMap for lowercase. "What if Unicode?" → use HashMap<Character, Integer>.' },
      { type: 'code', title: 'Group Anagrams (LeetCode #49)', difficulty: 'Medium', duration: 40,
        pattern: 'Hash Map with Sorted Key',
        approach: 'Sort each string → use sorted version as key → group originals under same key.',
        code: `public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}`,
        why: 'Key insight: anagrams share the same sorted form. This "normalize → group" pattern appears in many problems.' },
      { type: 'interview', title: 'Q: HashMap vs ConcurrentHashMap?', duration: 20,
        answer: 'HashMap is NOT thread-safe. ConcurrentHashMap uses fine-grained locking (CAS + synchronized on bins in Java 8). Doesn\'t allow null keys/values. Use when multiple threads access the map.',
        why: 'Every Java senior dev MUST know this. It\'s asked directly or comes up when discussing thread safety in microservices.' },
    ],
    totalMinutes: 105,
    problems: ['Valid Anagram', 'Group Anagrams'],
  },
  {
    day: 3, week: 1, phase: 'phase1',
    topic: 'Prefix Sum & Sliding Window Intro',
    subtopic: 'Product of Array Except Self, Best Time to Buy/Sell',
    study: [
      { type: 'concept', title: 'Prefix Sum technique: why it works', duration: 25,
        why: 'Prefix sum turns "sum of subarray" from O(n²) to O(n). Foundational optimization.' },
      { type: 'code', title: 'Product of Array Except Self (LeetCode #238)', difficulty: 'Medium', duration: 45,
        pattern: 'Prefix & Suffix Arrays',
        approach: 'Build prefix products (left) and suffix products (right). Multiply. O(n) time, O(1) extra space.',
        code: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    result[0] = 1;
    for (int i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    int right = 1;
    for (int i = n - 1; i >= 0; i--) {
        result[i] *= right;
        right *= nums[i];
    }
    return result;
}`,
        why: 'FAANG favorite. The "no division" constraint is the real challenge. Discuss brute force first, then optimize.' },
      { type: 'code', title: 'Best Time to Buy and Sell Stock (LeetCode #121)', difficulty: 'Easy', duration: 30,
        pattern: 'Track Min So Far',
        approach: 'Track minimum price seen so far. At each step, calculate profit if sold today. Track max profit.',
        code: `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}`,
        why: 'Classic greedy. Follow-up: multiple buy/sell? (Same logic, sum all positive differences.)' },
      { type: 'interview', title: 'Q: Explain time vs space trade-off.', duration: 20,
        answer: 'Example: duplicates. Brute force: nested loops O(n²) time, O(1) space. HashSet: O(n) time, O(n) space. We TRADE space for speed. Always verbalize trade-offs in interviews.',
        why: 'This meta-question tests engineering maturity.' },
    ],
    totalMinutes: 120,
    problems: ['Product of Array Except Self', 'Best Time to Buy and Sell Stock'],
  },
  {
    day: 4, week: 1, phase: 'phase1',
    topic: 'Two Pointers & Sliding Window',
    subtopic: '3Sum, Container With Most Water',
    study: [
      { type: 'concept', title: 'Two pointer patterns: opposite ends, same direction, sliding window', duration: 25,
        why: 'Two pointers solve a HUGE category of problems in O(n). Recognizing when to use them is a key skill.' },
      { type: 'code', title: '3Sum (LeetCode #15)', difficulty: 'Medium', duration: 50,
        pattern: 'Sort + Two Pointers',
        approach: 'Sort. Fix one element, two pointers for remaining two. Skip duplicates. O(n²).',
        code: `public List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    for (int i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int left = i + 1, right = nums.length - 1;
        while (left < right) {
            int sum = nums[i] + nums[left] + nums[right];
            if (sum == 0) {
                result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                while (left < right && nums[left] == nums[left + 1]) left++;
                while (left < right && nums[right] == nums[right - 1]) right--;
                left++; right--;
            } else if (sum < 0) left++;
            else right--;
        }
    }
    return result;
}`,
        why: 'HARD for many. Sort first, two pointers eliminates one loop. Duplicate handling is where most bugs happen.' },
      { type: 'code', title: 'Container With Most Water (LeetCode #11)', difficulty: 'Medium', duration: 30,
        pattern: 'Two Pointers from Ends',
        approach: 'Start from both ends. Move shorter pointer inward (greedy). Track max area.',
        code: `public int maxArea(int[] height) {
    int left = 0, right = height.length - 1;
    int maxWater = 0;
    while (left < right) {
        int water = Math.min(height[left], height[right]) * (right - left);
        maxWater = Math.max(maxWater, water);
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxWater;
}`,
        why: 'Greedy proof: moving taller line inward can only decrease area. Always move shorter. This reasoning is what interviewers want.' },
      { type: 'interview', title: 'Q: Two pointers vs sliding window?', duration: 15,
        answer: 'Two pointers: find pairs/triplets satisfying condition (sorted arrays). Sliding window: contiguous subarray/substring satisfying condition (size constraint, char count). Sliding window maintains expand/contract "window".',
        why: 'Pattern recognition is 80% of DSA interviews.' },
    ],
    totalMinutes: 120,
    problems: ['3Sum', 'Container With Most Water'],
  },
  {
    day: 5, week: 1, phase: 'phase1',
    topic: 'Sliding Window Deep Dive',
    subtopic: 'Longest Substring, Minimum Window Substring',
    study: [
      { type: 'concept', title: 'Sliding window template: expand, contract, track state', duration: 20,
        why: 'Universal template for sliding window. Learn it once, apply everywhere.' },
      { type: 'code', title: 'Longest Substring Without Repeating (LeetCode #3)', difficulty: 'Medium', duration: 40,
        pattern: 'Sliding Window + HashMap',
        approach: 'Expand right. If duplicate, contract from left. Track max length.',
        code: `public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> map = new HashMap<>();
    int maxLen = 0, left = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (map.containsKey(c)) {
            left = Math.max(left, map.get(c) + 1);
        }
        map.put(c, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}`,
        why: 'The Math.max prevents left from moving backward. Subtle bug source — discuss it in interviews.' },
      { type: 'code', title: 'Minimum Window Substring (LeetCode #76)', difficulty: 'Hard', duration: 50,
        pattern: 'Sliding Window + Char Counting',
        approach: 'Expand to include all chars of t. Contract to find minimum. "formed" counter tracks completeness.',
        code: `public String minWindow(String s, String t) {
    Map<Character, Integer> tCount = new HashMap<>();
    for (char c : t.toCharArray()) tCount.merge(c, 1, Integer::sum);
    Map<Character, Integer> window = new HashMap<>();
    int left = 0, formed = 0, required = tCount.size();
    int[] ans = {-1, 0, 0};
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        window.merge(c, 1, Integer::sum);
        if (tCount.containsKey(c) && window.get(c).equals(tCount.get(c))) formed++;
        while (left <= right && formed == required) {
            if (ans[0] == -1 || right - left + 1 < ans[0]) {
                ans[0] = right - left + 1;
                ans[1] = left; ans[2] = right;
            }
            char lc = s.charAt(left);
            window.merge(lc, -1, Integer::sum);
            if (tCount.containsKey(lc) && window.get(lc) < tCount.get(lc)) formed--;
            left++;
        }
    }
    return ans[0] == -1 ? "" : s.substring(ans[1], ans[2] + 1);
}`,
        why: 'HARD but follows exact template. Master this → solve 90% of sliding window problems. Very common at Google, Amazon.' },
      { type: 'interview', title: 'Q: Explain the sliding window template.', duration: 15,
        answer: '1) Init left=0, result. 2) Expand: move right, add to window. 3) While valid: update result, contract left. 4) Return. The "while" contraction finds optimal, not just any valid window.',
        why: 'Having a template means faster coding and fewer bugs under pressure.' },
    ],
    totalMinutes: 125,
    problems: ['Longest Substring Without Repeating Characters', 'Minimum Window Substring'],
  },
  {
    day: 6, week: 1, phase: 'phase1',
    topic: 'Review + Java Collections Deep Dive',
    subtopic: 'ArrayList vs LinkedList, HashMap internals, Top K',
    study: [
      { type: 'concept', title: 'ArrayList internals: array doubling, amortized O(1)', duration: 25,
        why: '"Why ArrayList > LinkedList?" Cache locality. LinkedList nodes scattered; ArrayList contiguous.' },
      { type: 'concept', title: 'HashMap: hash function, bucket index, treeification (Java 8+)', duration: 30,
        why: 'Java 8: bucket >8 entries → linked list to red-black tree. O(n) → O(log n). FAVORITE senior question.' },
      { type: 'concept', title: 'Comparable vs Comparator', duration: 20,
        why: 'Comparable = natural ordering. Comparator = custom. Both needed for sorting problems.' },
      { type: 'code', title: 'Top K Frequent Elements (LeetCode #347)', difficulty: 'Medium', duration: 40,
        pattern: 'HashMap + Bucket Sort / Heap',
        approach: 'Count frequencies. Bucket sort (index = frequency) for O(n).',
        code: `public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> count = new HashMap<>();
    for (int n : nums) count.merge(n, 1, Integer::sum);
    List<Integer>[] buckets = new List[nums.length + 1];
    for (int i = 0; i <= nums.length; i++) buckets[i] = new ArrayList<>();
    for (var entry : count.entrySet()) {
        buckets[entry.getValue()].add(entry.getKey());
    }
    int[] result = new int[k];
    int idx = 0;
    for (int i = buckets.length - 1; i >= 0 && idx < k; i--) {
        for (int n : buckets[i]) {
            result[idx++] = n;
            if (idx == k) break;
        }
    }
    return result;
}`,
        why: 'Two approaches: Min-heap O(n log k) and Bucket sort O(n). Discuss BOTH.' },
      { type: 'review', title: 'Week 1 Review: redo any problems you struggled with', duration: 30,
        why: 'Spaced repetition retains patterns. Can\'t solve without hints? You haven\'t learned it.' },
    ],
    totalMinutes: 145,
    problems: ['Top K Frequent Elements'],
  },
  {
    day: 7, week: 1, phase: 'phase1',
    topic: 'Rest + Light Review',
    subtopic: 'Review patterns, Java Memory Model',
    study: [
      { type: 'concept', title: 'Stack vs Heap memory in Java', duration: 30,
        why: 'Where variables live → reason about performance, memory leaks, concurrency.' },
      { type: 'concept', title: 'Garbage Collection: Young Gen, Old Gen, G1GC basics', duration: 30,
        why: 'Senior roles ask about GC. Eden → Survivor → Old Gen. G1GC regions. Stop-the-world vs concurrent.' },
      { type: 'review', title: 'Rewrite 3Sum and Longest Substring from memory', duration: 40,
        why: 'Can write without looking → internalized. If not, practice more.' },
      { type: 'rest', title: 'Take a walk. Rest your brain.', duration: 20,
        why: 'Burnout kills preparation. Rest is productive. Brain consolidates during downtime.' },
    ],
    totalMinutes: 120,
    problems: [],
  },
  // Week 2
  {
    day: 8, week: 2, phase: 'phase1',
    topic: 'Linked Lists — Fundamentals',
    subtopic: 'Reverse, Merge Two Sorted Lists',
    study: [
      { type: 'concept', title: 'Singly vs Doubly linked lists', duration: 20,
        why: 'Singly: less memory. Doubly: O(1) deletion with node reference. Java LinkedList is doubly.' },
      { type: 'code', title: 'Reverse Linked List (LeetCode #206)', difficulty: 'Easy', duration: 25,
        pattern: 'Three Pointers (prev, curr, next)',
        code: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
        why: 'MEMORIZE THIS. Used as subroutine in many hard problems.' },
      { type: 'code', title: 'Merge Two Sorted Lists (LeetCode #21)', difficulty: 'Easy', duration: 30,
        pattern: 'Dummy Head + Two Pointers',
        code: `public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0), curr = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
        else { curr.next = l2; l2 = l2.next; }
        curr = curr.next;
    }
    curr.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}`,
        why: 'Dummy head eliminates edge cases. Learn the pattern, not just the solution.' },
      { type: 'interview', title: 'Q: LinkedList vs ArrayList?', duration: 15,
        answer: 'Almost never use LinkedList in practice. O(1) insert at head, but O(n) access. ArrayList: O(1) access, cache-friendly. Use ArrayDeque for deque operations.',
        why: 'TRICK question. Real answer: "I\'d almost always use ArrayList or ArrayDeque."' },
    ],
    totalMinutes: 90,
    problems: ['Reverse Linked List', 'Merge Two Sorted Lists'],
  },
  {
    day: 9, week: 2, phase: 'phase1',
    topic: 'Linked Lists — Fast & Slow Pointers',
    subtopic: 'Cycle Detection, Reorder List',
    study: [
      { type: 'concept', title: 'Floyd\'s Cycle Detection: why fast/slow works', duration: 20,
        why: 'Like two runners on circular track — fast laps slow. Math proves they meet.' },
      { type: 'code', title: 'Linked List Cycle (LeetCode #141)', difficulty: 'Easy', duration: 20,
        pattern: "Floyd's Tortoise and Hare",
        code: `public boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
        why: 'O(1) space! Follow-up: find cycle start → one pointer to head, both move 1 step, meet at start.' },
      { type: 'code', title: 'Reorder List (LeetCode #143)', difficulty: 'Medium', duration: 45,
        pattern: 'Find Middle + Reverse + Merge',
        code: `public void reorderList(ListNode head) {
    if (head == null || head.next == null) return;
    ListNode slow = head, fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next; fast = fast.next.next;
    }
    ListNode prev = null, curr = slow.next;
    slow.next = null;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev; prev = curr; curr = next;
    }
    ListNode first = head, second = prev;
    while (second != null) {
        ListNode t1 = first.next, t2 = second.next;
        first.next = second; second.next = t1;
        first = t1; second = t2;
    }
}`,
        why: 'Combines THREE patterns. If you know the blocks, you assemble solutions.' },
      { type: 'interview', title: 'Q: LinkedList.iterator() concurrent modification?', duration: 15,
        answer: 'Throws ConcurrentModificationException (fail-fast). Iterator checks modification count. For concurrent use: CopyOnWriteArrayList or synchronize externally.',
        why: 'Practical Java knowledge from production experience.' },
    ],
    totalMinutes: 100,
    problems: ['Linked List Cycle', 'Reorder List'],
  },
  {
    day: 10, week: 2, phase: 'phase1',
    topic: 'Stacks & Queues',
    subtopic: 'Valid Parentheses, Min Stack, Queue from Stacks',
    study: [
      { type: 'concept', title: 'Stack = LIFO, Queue = FIFO. Real-world uses.', duration: 15,
        why: 'Stack: undo, browser back, DFS. Queue: BFS, scheduling, print queue.' },
      { type: 'code', title: 'Valid Parentheses (LeetCode #20)', difficulty: 'Easy', duration: 20,
        pattern: 'Stack Matching',
        code: `public boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');
        else if (c == '[') stack.push(']');
        else if (c == '{') stack.push('}');
        else if (stack.isEmpty() || stack.pop() != c) return false;
    }
    return stack.isEmpty();
}`,
        why: 'Push EXPECTED closing bracket, then compare. Elegant one-pass.' },
      { type: 'code', title: 'Min Stack (LeetCode #155)', difficulty: 'Medium', duration: 35,
        pattern: 'Auxiliary Stack',
        code: `class MinStack {
    Deque<Integer> stack = new ArrayDeque<>();
    Deque<Integer> minStack = new ArrayDeque<>();
    public void push(int val) {
        stack.push(val);
        minStack.push(Math.min(val, minStack.isEmpty() ? val : minStack.peek()));
    }
    public void pop() { stack.pop(); minStack.pop(); }
    public int top() { return stack.peek(); }
    public int getMin() { return minStack.peek(); }
}`,
        why: 'O(1) getMin with O(n) extra space. Alternative: encode min in stack (2*val - prevMin) for O(1) space.' },
      { type: 'code', title: 'Queue using Stacks (LeetCode #232)', difficulty: 'Easy', duration: 25,
        pattern: 'Two Stacks (amortized)',
        code: `class MyQueue {
    Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
    public void push(int x) { in.push(x); }
    public int pop() { peek(); return out.pop(); }
    public int peek() {
        if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
        return out.peek();
    }
    public boolean empty() { return in.isEmpty() && out.isEmpty(); }
}`,
        why: 'Amortized O(1). Each element moved at most twice. Amortized analysis appears in system design too.' },
      { type: 'interview', title: 'Q: Stack vs Deque in Java?', duration: 10,
        answer: 'Stack is legacy (extends Vector, synchronized). Use ArrayDeque — faster, implements Deque. LIFO: push/pop. FIFO: offer/poll.',
        why: 'Modern Java best practices, not textbook answers.' },
    ],
    totalMinutes: 105,
    problems: ['Valid Parentheses', 'Min Stack', 'Implement Queue using Stacks'],
  },
  {
    day: 11, week: 2, phase: 'phase1',
    topic: 'Binary Search',
    subtopic: 'Rotated Array, Find Min, Koko Bananas',
    study: [
      { type: 'concept', title: 'Binary search template: works on ANY monotonic function', duration: 20,
        why: 'Not just sorted arrays. "Can I complete tasks in K days?" → binary search on K.' },
      { type: 'code', title: 'Search in Rotated Sorted Array (LeetCode #33)', difficulty: 'Medium', duration: 40,
        pattern: 'Modified Binary Search',
        code: `public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) right = mid - 1;
            else left = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    return -1;
}`,
        why: '"One half is always sorted" insight. Tests if you can modify standard algorithms.' },
      { type: 'code', title: 'Koko Eating Bananas (LeetCode #875)', difficulty: 'Medium', duration: 35,
        pattern: 'Binary Search on Answer',
        code: `public int minEatingSpeed(int[] piles, int h) {
    int left = 1, right = Arrays.stream(piles).max().getAsInt();
    while (left < right) {
        int mid = left + (right - left) / 2;
        int hours = 0;
        for (int pile : piles) hours += (pile + mid - 1) / mid;
        if (hours <= h) right = mid;
        else left = mid + 1;
    }
    return left;
}`,
        why: 'Binary search on ANSWER space, not index. "Minimum capacity", "Split array largest sum" — all same pattern.' },
      { type: 'interview', title: 'Q: When is binary search applicable?', duration: 10,
        answer: 'When search space is monotonic: if condition(mid) is true, condition(mid+1) also true. Eliminate half each time. Not just for sorted arrays!',
        why: 'This understanding separates seniors. Binary search on answer space is a pattern many miss.' },
    ],
    totalMinutes: 105,
    problems: ['Search in Rotated Sorted Array', 'Find Minimum in Rotated Array', 'Koko Eating Bananas'],
  },
  {
    day: 12, week: 2, phase: 'phase1',
    topic: 'Sorting Algorithms',
    subtopic: 'Merge Sort, Quick Sort, Java Arrays.sort()',
    study: [
      { type: 'concept', title: 'Merge Sort: divide, conquer, merge. O(n log n) guaranteed.', duration: 25,
        why: 'Stable, guaranteed. Java\'s Arrays.sort() for objects uses TimSort (merge+insertion hybrid).' },
      { type: 'concept', title: 'Quick Sort: pivot, partition. O(n log n) avg.', duration: 25,
        why: 'Faster in practice (cache-friendly, in-place). Java uses it for primitives. Know both.' },
      { type: 'code', title: 'Merge Sort Implementation', difficulty: 'Medium', duration: 35,
        pattern: 'Divide and Conquer',
        code: `public void mergeSort(int[] arr, int left, int right) {
    if (left >= right) return;
    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
}
private void merge(int[] arr, int l, int m, int r) {
    int[] tmp = new int[r - l + 1];
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) tmp[k++] = arr[i] <= arr[j] ? arr[i++] : arr[j++];
    while (i <= m) tmp[k++] = arr[i++];
    while (j <= r) tmp[k++] = arr[j++];
    System.arraycopy(tmp, 0, arr, l, tmp.length);
}`,
        why: 'MERGE SORT IS EVERYWHERE. Inversion count, external sort, linked list sort, merge K sorted.' },
      { type: 'code', title: 'Quick Sort + Partition', difficulty: 'Medium', duration: 35,
        pattern: 'Partition + Recurse',
        code: `public void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}
private int partition(int[] arr, int low, int high) {
    int pivot = arr[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++; int t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        }
    }
    int t = arr[i+1]; arr[i+1] = arr[high]; arr[high] = t;
    return i + 1;
}`,
        why: 'Partition function used in QuickSelect (Kth largest), Dutch National Flag. The pattern is more valuable than the sort.' },
      { type: 'interview', title: 'Q: Java Arrays.sort() — what algorithm?', duration: 10,
        answer: 'Primitives: Dual-Pivot Quicksort. Objects: TimSort (stable, O(n log n)). Objects use stable sort because they might implement Comparable.',
        why: 'Deep Java knowledge. Many say "quicksort" — correct answer depends on type!' },
    ],
    totalMinutes: 130,
    problems: ['Merge Sort', 'Quick Sort'],
  },
  {
    day: 13, week: 2, phase: 'phase1',
    topic: 'Heap / Priority Queue',
    subtopic: 'Kth Largest, Merge K Lists, Find Median',
    study: [
      { type: 'concept', title: 'Min-heap vs Max-heap. Java PriorityQueue is min-heap.', duration: 20,
        why: 'O(log n) insert, O(1) peek. Essential for "top K", "median", "scheduling".' },
      { type: 'code', title: 'Kth Largest Element (LeetCode #215)', difficulty: 'Medium', duration: 30,
        pattern: 'Min-Heap of Size K',
        code: `public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int num : nums) {
        heap.offer(num);
        if (heap.size() > k) heap.poll();
    }
    return heap.peek();
}`,
        why: 'O(n log k). Alternative: QuickSelect O(n) avg. Start with heap, mention QuickSelect as optimization.' },
      { type: 'code', title: 'Merge K Sorted Lists (LeetCode #23)', difficulty: 'Hard', duration: 45,
        pattern: 'Priority Queue (K-way Merge)',
        code: `public ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>(Comparator.comparingInt(n -> n.val));
    for (ListNode node : lists) if (node != null) heap.offer(node);
    ListNode dummy = new ListNode(0), curr = dummy;
    while (!heap.isEmpty()) {
        ListNode node = heap.poll();
        curr.next = node; curr = curr.next;
        if (node.next != null) heap.offer(node.next);
    }
    return dummy.next;
}`,
        why: 'K-way merge: merge K sorted files, external sorting, streams. O(n log k).' },
      { type: 'code', title: 'Find Median from Data Stream (LeetCode #295)', difficulty: 'Hard', duration: 45,
        pattern: 'Two Heaps',
        code: `class MedianFinder {
    PriorityQueue<Integer> lo = new PriorityQueue<>(Collections.reverseOrder());
    PriorityQueue<Integer> hi = new PriorityQueue<>();
    public void addNum(int num) {
        lo.offer(num);
        hi.offer(lo.poll());
        if (hi.size() > lo.size()) lo.offer(hi.poll());
    }
    public double findMedian() {
        if (lo.size() > hi.size()) return lo.peek();
        return (lo.peek() + hi.peek()) / 2.0;
    }
}`,
        why: 'TWO HEAPS pattern. Split data into halves. O(log n) insert, O(1) median. Classic.' },
      { type: 'interview', title: 'Q: PriorityQueue thread-safe?', duration: 10,
        answer: 'No! Use PriorityBlockingQueue (blocking) or synchronized externally. Internally binary heap (array-based).',
        why: 'Practical production knowledge.' },
    ],
    totalMinutes: 150,
    problems: ['Kth Largest Element', 'Merge K Sorted Lists', 'Find Median from Data Stream'],
  },
  {
    day: 14, week: 2, phase: 'phase1',
    topic: 'Week 2 Review + Pattern Consolidation',
    subtopic: 'Review patterns, redo weak problems',
    study: [
      { type: 'review', title: 'Pattern cheat sheet: Hash Map, Two Pointers, Sliding Window, Binary Search, Stack, Heap', duration: 30,
        why: '"Top K" → heap. "Sorted array" → binary search. "Contiguous subarray" → sliding window. Instant recognition.' },
      { type: 'code', title: 'Redo your 3 weakest problems', duration: 60,
        why: 'Targeted practice on weaknesses is 10x more effective than random new problems.' },
      { type: 'concept', title: 'Java Generics: type erasure, bounded wildcards, PECS', duration: 25,
        why: 'Producer Extends, Consumer Super (PECS). <? extends T> for reading, <? super T> for writing.' },
      { type: 'interview', title: 'Q: O(1) insert, delete, getRandom?', duration: 20,
        answer: 'ArrayList + HashMap. ArrayList: O(1) random access. HashMap<value, index>: O(1) lookup. Delete: swap with last, update HashMap, remove last. (LeetCode #380)',
        why: 'Combines multiple data structures. Creative thinking. Common at Amazon.' },
    ],
    totalMinutes: 135,
    problems: ['RandomizedSet (LeetCode #380)'],
  },
  // Week 3
  {
    day: 15, week: 3, phase: 'phase1',
    topic: 'Binary Trees — Traversal & Basics',
    subtopic: 'Level Order, Max Depth, Invert Tree',
    study: [
      { type: 'concept', title: 'Tree traversals: recursive and iterative', duration: 25,
        why: 'Iterative traversal with explicit stack is a common interview question.' },
      { type: 'code', title: 'Level Order Traversal (LeetCode #102)', difficulty: 'Medium', duration: 30,
        pattern: 'BFS with Queue',
        code: `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    Queue<TreeNode> q = new LinkedList<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int size = q.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            level.add(node.val);
            if (node.left != null) q.offer(node.left);
            if (node.right != null) q.offer(node.right);
        }
        result.add(level);
    }
    return result;
}`,
        why: 'BFS template. Same pattern: right side view, zigzag, min depth. Learn the template.' },
      { type: 'code', title: 'Maximum Depth (LeetCode #104)', difficulty: 'Easy', duration: 15,
        pattern: 'DFS Recursion',
        code: `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
        why: 'Foundation. Every tree problem starts with: recursive DFS or iterative BFS?' },
      { type: 'code', title: 'Invert Binary Tree (LeetCode #226)', difficulty: 'Easy', duration: 15,
        pattern: 'Recursive Swap',
        code: `public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode left = invertTree(root.left);
    TreeNode right = invertTree(root.right);
    root.left = right; root.right = left;
    return root;
}`,
        why: 'Google\'s head of HR said most candidates fail this. It\'s EASY. Don\'t overthink.' },
      { type: 'interview', title: 'Q: Recursion vs Iteration?', duration: 15,
        answer: 'Recursion: natural for trees/graphs, divide-and-conquer. Iteration: when depth too large (StackOverflow), or need control. Java default stack ~1MB. Deep recursion → explicit stack.',
        why: 'Shows engineering maturity.' },
    ],
    totalMinutes: 100,
    problems: ['Level Order Traversal', 'Maximum Depth', 'Invert Binary Tree'],
  },
  {
    day: 16, week: 3, phase: 'phase1',
    topic: 'Binary Search Trees',
    subtopic: 'Validate BST, Kth Smallest, LCA',
    study: [
      { type: 'concept', title: 'BST property: left < root < right. Inorder = sorted.', duration: 15,
        why: 'BST property is foundation. Inorder gives sorted order.' },
      { type: 'code', title: 'Validate BST (LeetCode #98)', difficulty: 'Medium', duration: 35,
        pattern: 'DFS with Range Bounds',
        code: `public boolean isValidBST(TreeNode root) {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
private boolean validate(TreeNode n, long min, long max) {
    if (n == null) return true;
    if (n.val <= min || n.val >= max) return false;
    return validate(n.left, min, n.val) && validate(n.right, n.val, max);
}`,
        why: 'Range approach ensures ALL descendants valid. Use long for Integer.MIN/MAX edge case.' },
      { type: 'code', title: 'Lowest Common Ancestor of BST (LeetCode #235)', difficulty: 'Medium', duration: 25,
        pattern: 'BST Property Exploitation',
        code: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
    return null;
}`,
        why: 'For BST, use ordering. For regular binary tree LCA — different (harder) solution. Know both.' },
      { type: 'code', title: 'Kth Smallest in BST (LeetCode #230)', difficulty: 'Medium', duration: 25,
        pattern: 'Iterative Inorder',
        code: `public int kthSmallest(TreeNode root, int k) {
    Deque<TreeNode> stack = new ArrayDeque<>();
    TreeNode curr = root;
    while (curr != null || !stack.isEmpty()) {
        while (curr != null) { stack.push(curr); curr = curr.left; }
        curr = stack.pop();
        if (--k == 0) return curr.val;
        curr = curr.right;
    }
    return -1;
}`,
        why: 'Iterative inorder: MUST-KNOW. Go left, process, go right. Used in many BST problems.' },
      { type: 'interview', title: 'Q: BST vs HashMap for lookup?', duration: 10,
        answer: 'BST: O(log n), sorted, range queries. HashMap: O(1) avg, no ordering. BST when ordering/range needed. HashMap for fast key-value.',
        why: 'Classic comparison. Right tool for the job.' },
    ],
    totalMinutes: 110,
    problems: ['Validate BST', 'Lowest Common Ancestor', 'Kth Smallest in BST'],
  },
  {
    day: 17, week: 3, phase: 'phase1',
    topic: 'Tree Advanced Patterns',
    subtopic: 'Diameter, Path Sum, Serialize/Deserialize',
    study: [
      { type: 'code', title: 'Diameter of Binary Tree (LeetCode #543)', difficulty: 'Easy', duration: 25,
        pattern: 'DFS returning height + global variable',
        code: `int diameter = 0;
public int diameterOfBinaryTree(TreeNode root) { height(root); return diameter; }
private int height(TreeNode node) {
    if (node == null) return 0;
    int l = height(node.left), r = height(node.right);
    diameter = Math.max(diameter, l + r);
    return 1 + Math.max(l, r);
}`,
        why: 'DFS that returns one value but tracks another globally. Used in balanced tree, max path sum.' },
      { type: 'code', title: 'Maximum Path Sum (LeetCode #124)', difficulty: 'Hard', duration: 45,
        pattern: 'DFS with global max',
        code: `int maxSum = Integer.MIN_VALUE;
public int maxPathSum(TreeNode root) { dfs(root); return maxSum; }
private int dfs(TreeNode n) {
    if (n == null) return 0;
    int l = Math.max(0, dfs(n.left)), r = Math.max(0, dfs(n.right));
    maxSum = Math.max(maxSum, n.val + l + r);
    return n.val + Math.max(l, r);
}`,
        why: 'Math.max(0, …) handles negative paths. Return single-branch (parent can\'t use both).' },
      { type: 'code', title: 'Serialize/Deserialize (LeetCode #297)', difficulty: 'Hard', duration: 45,
        pattern: 'Preorder with null markers',
        code: `public class Codec {
    public String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        ser(root, sb); return sb.toString();
    }
    private void ser(TreeNode n, StringBuilder sb) {
        if (n == null) { sb.append("null,"); return; }
        sb.append(n.val).append(",");
        ser(n.left, sb); ser(n.right, sb);
    }
    public TreeNode deserialize(String data) {
        Queue<String> q = new LinkedList<>(Arrays.asList(data.split(",")));
        return des(q);
    }
    private TreeNode des(Queue<String> q) {
        String v = q.poll();
        if (v.equals("null")) return null;
        TreeNode n = new TreeNode(Integer.parseInt(v));
        n.left = des(q); n.right = des(q);
        return n;
    }
}`,
        why: 'Tests tree structure + recursion understanding. Discuss trade-offs: preorder (compact) vs level order (intuitive).' },
      { type: 'interview', title: 'Q: Serialize tree to JSON?', duration: 15,
        answer: '{"val":5,"left":{…},"right":{…}}. Null as null. Level-order: [1,2,3,null,null,4,5]. JSON: readable but verbose. Binary: compact but not debuggable.',
        why: 'Practical system design. Real-world trade-offs.' },
    ],
    totalMinutes: 130,
    problems: ['Diameter of Binary Tree', 'Maximum Path Sum', 'Serialize/Deserialize'],
  },
  {
    day: 18, week: 3, phase: 'phase1',
    topic: 'Tries (Prefix Trees)',
    subtopic: 'Implement Trie, Word Search II',
    study: [
      { type: 'concept', title: 'Trie: O(L) lookup for prefix operations', duration: 20,
        why: 'Autocomplete, spell checkers, IP routing. O(L) where L = word length, independent of word count.' },
      { type: 'code', title: 'Implement Trie (LeetCode #208)', difficulty: 'Medium', duration: 35,
        pattern: 'Trie Node with Children Array',
        code: `class Trie {
    TrieNode root = new TrieNode();
    static class TrieNode {
        TrieNode[] children = new TrieNode[26];
        boolean isEnd;
    }
    public void insert(String word) {
        TrieNode node = root;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (node.children[i] == null) node.children[i] = new TrieNode();
            node = node.children[i];
        }
        node.isEnd = true;
    }
    public boolean search(String word) {
        TrieNode n = find(word); return n != null && n.isEnd;
    }
    public boolean startsWith(String prefix) { return find(prefix) != null; }
    private TrieNode find(String s) {
        TrieNode node = root;
        for (char c : s.toCharArray()) {
            node = node.children[c - 'a'];
            if (node == null) return null;
        }
        return node;
    }
}`,
        why: 'MEMORIZE the structure. Used in autocomplete, dictionary, Word Search II.' },
      { type: 'code', title: 'Word Search II (LeetCode #212)', difficulty: 'Hard', duration: 50,
        pattern: 'Trie + DFS Backtracking',
        approach: 'Build Trie from word list. DFS on board, following Trie paths.',
        why: 'Without Trie: DFS for each word (TLE). With Trie: one DFS finds all words. Optimization thinking.' },
      { type: 'interview', title: 'Q: Trie vs HashMap for dictionary?', duration: 10,
        answer: 'HashMap: O(L) exact lookup, no prefix. Trie: O(L) lookup AND prefix search, less memory for shared prefixes. Trie for autocomplete; HashMap for exact lookups.',
        why: 'Choose right data structure. Engineering judgment.' },
    ],
    totalMinutes: 115,
    problems: ['Implement Trie', 'Word Search II'],
  },
  {
    day: 19, week: 3, phase: 'phase1',
    topic: 'Graphs — BFS & DFS',
    subtopic: 'Number of Islands, Clone Graph, Course Schedule',
    study: [
      { type: 'concept', title: 'Adjacency list vs matrix', duration: 15,
        why: 'List: O(V+E), sparse. Matrix: O(V²), dense. Usually list in interviews.' },
      { type: 'code', title: 'Number of Islands (LeetCode #200)', difficulty: 'Medium', duration: 30,
        pattern: 'DFS Flood Fill',
        code: `public int numIslands(char[][] grid) {
    int count = 0;
    for (int i = 0; i < grid.length; i++)
        for (int j = 0; j < grid[0].length; j++)
            if (grid[i][j] == '1') { count++; dfs(grid, i, j); }
    return count;
}
private void dfs(char[][] g, int i, int j) {
    if (i < 0 || i >= g.length || j < 0 || j >= g[0].length || g[i][j] != '1') return;
    g[i][j] = '0';
    dfs(g, i+1, j); dfs(g, i-1, j); dfs(g, i, j+1); dfs(g, i, j-1);
}`,
        why: 'Classic flood fill. Same: connected components, provinces, surrounded regions.' },
      { type: 'code', title: 'Course Schedule (LeetCode #207)', difficulty: 'Medium', duration: 40,
        pattern: 'Topological Sort (Kahn\'s BFS)',
        code: `public boolean canFinish(int n, int[][] pre) {
    List<List<Integer>> g = new ArrayList<>();
    int[] in = new int[n];
    for (int i = 0; i < n; i++) g.add(new ArrayList<>());
    for (int[] p : pre) { g.get(p[1]).add(p[0]); in[p[0]]++; }
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < n; i++) if (in[i] == 0) q.offer(i);
    int cnt = 0;
    while (!q.isEmpty()) {
        int c = q.poll(); cnt++;
        for (int next : g.get(c)) if (--in[next] == 0) q.offer(next);
    }
    return cnt == n;
}`,
        why: 'Topological sort = ordering where parent before child. Build systems, scheduling, dependencies. VERY common.' },
      { type: 'code', title: 'Clone Graph (LeetCode #133)', difficulty: 'Medium', duration: 30,
        pattern: 'BFS + HashMap (old→new)',
        code: `public Node cloneGraph(Node node) {
    if (node == null) return null;
    Map<Node, Node> map = new HashMap<>();
    map.put(node, new Node(node.val));
    Queue<Node> q = new LinkedList<>(); q.offer(node);
    while (!q.isEmpty()) {
        Node curr = q.poll();
        for (Node nb : curr.neighbors) {
            if (!map.containsKey(nb)) {
                map.put(nb, new Node(nb.val)); q.offer(nb);
            }
            map.get(curr).neighbors.add(map.get(nb));
        }
    }
    return map.get(node);
}`,
        why: 'HashMap prevents duplicate clones. old→new mapping pattern used in many clone/copy problems.' },
      { type: 'interview', title: 'Q: BFS vs DFS?', duration: 10,
        answer: 'BFS: shortest path (unweighted), level-order, close to root. DFS: path finding, cycle detection, deep solutions. BFS: more memory (entire level). DFS: less (path length).',
        why: 'Fundamental. Discuss memory too.' },
    ],
    totalMinutes: 125,
    problems: ['Number of Islands', 'Course Schedule', 'Clone Graph'],
  },
  {
    day: 20, week: 3, phase: 'phase1',
    topic: 'Graphs — Advanced',
    subtopic: 'Pacific Atlantic, Word Ladder',
    study: [
      { type: 'code', title: 'Pacific Atlantic Water Flow (LeetCode #417)', difficulty: 'Medium', duration: 40,
        pattern: 'Multi-source BFS/DFS',
        approach: 'BFS from all Pacific edges AND all Atlantic edges. Intersection = answer.',
        why: 'Multi-source BFS: start from multiple points. Used in "rotting oranges", "01 matrix". Think backwards from answer.' },
      { type: 'code', title: 'Word Ladder (LeetCode #127)', difficulty: 'Hard', duration: 45,
        pattern: 'BFS Shortest Path',
        code: `public int ladderLength(String begin, String end, List<String> words) {
    Set<String> set = new HashSet<>(words);
    if (!set.contains(end)) return 0;
    Queue<String> q = new LinkedList<>(); q.offer(begin);
    int level = 1;
    while (!q.isEmpty()) {
        for (int i = q.size(); i > 0; i--) {
            char[] ch = q.poll().toCharArray();
            for (int j = 0; j < ch.length; j++) {
                char orig = ch[j];
                for (char c = 'a'; c <= 'z'; c++) {
                    ch[j] = c;
                    String w = new String(ch);
                    if (w.equals(end)) return level + 1;
                    if (set.contains(w)) { q.offer(w); set.remove(w); }
                }
                ch[j] = orig;
            }
        }
        level++;
    }
    return 0;
}`,
        why: 'BFS = shortest path in unweighted graph. Generate neighbors on-the-fly by changing chars.' },
      { type: 'interview', title: 'Q: Detect cycle in directed graph?', duration: 15,
        answer: '3 ways: (1) DFS with 3 colors (white/gray/black — visit gray = cycle). (2) Kahn\'s: processed < total = cycle. (3) DFS + recursion stack. All O(V+E). Kahn\'s preferred (also gives order).',
        why: 'Multiple approaches. Discussing all three shows depth.' },
    ],
    totalMinutes: 100,
    problems: ['Pacific Atlantic Water Flow', 'Word Ladder'],
  },
  // ... (I'll continue with condensed entries for remaining days)
  {
    day: 21, week: 3, phase: 'phase1',
    topic: 'Week 3 Review + Java Concurrency',
    subtopic: 'Threads, synchronized, volatile, ExecutorService',
    study: [
      { type: 'review', title: 'Redo 3 hardest tree/graph problems', duration: 45,
        why: 'Repetition → instinct.' },
      { type: 'concept', title: 'Java Thread lifecycle: NEW → RUNNABLE → BLOCKED/WAITING → TERMINATED', duration: 20,
        why: 'Senior Java roles ALWAYS ask about threading.' },
      { type: 'concept', title: 'synchronized vs volatile vs Lock', duration: 20,
        why: 'synchronized: mutual exclusion + visibility. volatile: visibility only. Lock: flexible (tryLock, timed).' },
      { type: 'concept', title: 'ExecutorService: thread pools, submit vs execute, Future', duration: 20,
        why: 'Don\'t create threads manually. Use pools. FixedThreadPool, CachedThreadPool, ScheduledThreadPool.' },
      { type: 'interview', title: 'Q: What\'s a deadlock? How prevent?', duration: 15,
        answer: 'Two threads each holding lock the other needs. Prevention: (1) always lock in same order, (2) tryLock with timeout, (3) lock-free structures, (4) minimize lock scope.',
        why: 'Classic. Give real example: Account A ↔ Account B.' },
    ],
    totalMinutes: 120,
    problems: [],
  },
  {
    day: 22, week: 4, phase: 'phase1',
    topic: 'Backtracking',
    subtopic: 'Subsets, Permutations, Combination Sum, N-Queens',
    study: [
      { type: 'concept', title: 'Backtracking template: choose → explore → unchoose', duration: 20,
        why: 'DFS + undo. Template solves 20+ problems.' },
      { type: 'code', title: 'Subsets (LeetCode #78)', difficulty: 'Medium', duration: 25,
        pattern: 'Backtracking (include/exclude)',
        code: `public List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    bt(nums, 0, new ArrayList<>(), result);
    return result;
}
private void bt(int[] nums, int start, List<Integer> cur, List<List<Integer>> res) {
    res.add(new ArrayList<>(cur));
    for (int i = start; i < nums.length; i++) {
        cur.add(nums[i]);
        bt(nums, i + 1, cur, res);
        cur.remove(cur.size() - 1);
    }
}`,
        why: '"start" prevents duplicates. new ArrayList<>(cur) creates snapshot. Base template for ALL backtracking.' },
      { type: 'code', title: 'Combination Sum (LeetCode #39)', difficulty: 'Medium', duration: 35,
        pattern: 'Backtracking with pruning',
        code: `public List<List<Integer>> combinationSum(int[] nums, int target) {
    List<List<Integer>> result = new ArrayList<>();
    Arrays.sort(nums);
    bt(nums, target, 0, new ArrayList<>(), result);
    return result;
}
private void bt(int[] nums, int rem, int start, List<Integer> cur, List<List<Integer>> res) {
    if (rem == 0) { res.add(new ArrayList<>(cur)); return; }
    for (int i = start; i < nums.length; i++) {
        if (nums[i] > rem) break;
        cur.add(nums[i]);
        bt(nums, rem - nums[i], i, cur, res); // i not i+1 (reuse)
        cur.remove(cur.size() - 1);
    }
}`,
        why: 'Sort + pruning. "i" vs "i+1" controls reuse. Small change, big difference.' },
      { type: 'code', title: 'N-Queens (LeetCode #51)', difficulty: 'Hard', duration: 50,
        pattern: 'Backtracking with constraints',
        why: 'THE backtracking problem. Diagonal: |r1-r2| == |c1-c2|. Variants: Sudoku, N-Knights.' },
      { type: 'interview', title: 'Q: Backtracking vs DP?', duration: 10,
        answer: 'Backtracking: ALL possibilities, prune invalid. DP: optimal solution, overlapping subproblems. Test: same subproblem solved multiple times → DP.',
        why: 'Key distinction. Many problems solvable both ways.' },
    ],
    totalMinutes: 140,
    problems: ['Subsets', 'Combination Sum', 'N-Queens'],
  },
  {
    day: 23, week: 4, phase: 'phase1',
    topic: 'Dynamic Programming — 1D',
    subtopic: 'Climbing Stairs, House Robber, LIS',
    study: [
      { type: 'concept', title: 'DP thinking: state, transition, base case', duration: 20,
        why: 'DP = recursion + memoization. Hard part: identifying state and transitions.' },
      { type: 'code', title: 'Climbing Stairs (LeetCode #70)', difficulty: 'Easy', duration: 15,
        pattern: '1D DP (Fibonacci)',
        code: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) { int c = a + b; a = b; b = c; }
    return b;
}`,
        why: 'Space-optimized O(n)→O(1). This optimization works for many 1D DP.' },
      { type: 'code', title: 'House Robber (LeetCode #198)', difficulty: 'Medium', duration: 30,
        pattern: '1D DP (take/skip)',
        code: `public int rob(int[] nums) {
    int prev2 = 0, prev1 = 0;
    for (int num : nums) {
        int cur = Math.max(prev1, prev2 + num);
        prev2 = prev1; prev1 = cur;
    }
    return prev1;
}`,
        why: '"Take or skip" is fundamental. Robber II (circular), III (tree) are variants.' },
      { type: 'code', title: 'LIS (LeetCode #300)', difficulty: 'Medium', duration: 45,
        pattern: 'Binary Search O(n log n)',
        code: `public int lengthOfLIS(int[] nums) {
    List<Integer> tails = new ArrayList<>();
    for (int num : nums) {
        int pos = Collections.binarySearch(tails, num);
        if (pos < 0) pos = -(pos + 1);
        if (pos == tails.size()) tails.add(num);
        else tails.set(pos, num);
    }
    return tails.size();
}`,
        why: 'tails[i] = smallest ending element of increasing subseq of length i+1. Know both DP and binary search.' },
      { type: 'interview', title: 'Q: Top-down vs Bottom-up DP?', duration: 10,
        answer: 'Top-down: start from main, recurse, cache. Easier to think. Bottom-up: start from base, build up. No recursion, often space-optimizable. Same complexity. I prefer top-down for thinking, bottom-up for final code.',
        why: 'Personal preference with reasoning.' },
    ],
    totalMinutes: 120,
    problems: ['Climbing Stairs', 'House Robber', 'Longest Increasing Subsequence'],
  },
  {
    day: 24, week: 4, phase: 'phase1',
    topic: 'Dynamic Programming — 2D',
    subtopic: 'LCS, Edit Distance, Unique Paths',
    study: [
      { type: 'code', title: 'Longest Common Subsequence (LeetCode #1143)', difficulty: 'Medium', duration: 40,
        pattern: '2D DP (string comparison)',
        code: `public int longestCommonSubsequence(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m+1][n+1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = a.charAt(i-1) == b.charAt(j-1)
                ? dp[i-1][j-1] + 1
                : Math.max(dp[i-1][j], dp[i][j-1]);
    return dp[m][n];
}`,
        why: 'Foundation for edit distance, palindromic subsequence, min deletions.' },
      { type: 'code', title: 'Edit Distance (LeetCode #72)', difficulty: 'Hard', duration: 45,
        pattern: '2D DP (string transformation)',
        code: `public int minDistance(String w1, String w2) {
    int m = w1.length(), n = w2.length();
    int[][] dp = new int[m+1][n+1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = w1.charAt(i-1) == w2.charAt(j-1)
                ? dp[i-1][j-1]
                : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));
    return dp[m][n];
}`,
        why: '3 ops: insert(dp[i][j-1]+1), delete(dp[i-1][j]+1), replace(dp[i-1][j-1]+1). Very common at Google, MS.' },
      { type: 'code', title: 'Unique Paths (LeetCode #62)', difficulty: 'Medium', duration: 20,
        pattern: '2D DP (grid)',
        code: `public int uniquePaths(int m, int n) {
    int[] dp = new int[n]; Arrays.fill(dp, 1);
    for (int i = 1; i < m; i++)
        for (int j = 1; j < n; j++) dp[j] += dp[j-1];
    return dp[n-1];
}`,
        why: 'Space-optimized 2D→1D. Also: combinatorics C(m+n-2, m-1). Mention math solution.' },
      { type: 'interview', title: 'Q: How to identify DP problems?', duration: 10,
        answer: '(1) Optimal substructure — optimal contains optimal subproblems. (2) Overlapping subproblems — same subproblems solved multiple times. Draw recursion tree. Repeated states → DP.',
        why: 'Meta-question. Separates memorizers from understanders.' },
    ],
    totalMinutes: 115,
    problems: ['Longest Common Subsequence', 'Edit Distance', 'Unique Paths'],
  },
  {
    day: 25, week: 4, phase: 'phase1',
    topic: 'Phase 1 Final Review',
    subtopic: 'Timed assessment, identify weak areas',
    study: [
      { type: 'code', title: 'Timed: 3 medium problems in 90 minutes', duration: 90,
        why: 'Simulate pressure. Time constraint changes thinking.' },
      { type: 'review', title: 'Update pattern cheat sheet', duration: 20,
        why: 'Your pattern sheet is your interview weapon.' },
      { type: 'concept', title: 'Review all Java interview Qs from Phase 1', duration: 20,
        why: 'Java questions sprinkled throughout. Solid answers = confidence.' },
      { type: 'planning', title: 'Assess: which patterns still weak? Note for Phase 2.', duration: 15,
        why: 'Honest self-assessment is how you improve.' },
    ],
    totalMinutes: 145,
    problems: [],
  },
  // ═══ Phase 2-4: I'll add condensed but complete entries ═══
  // Phase 2 summary entries (days 26-50)
  ...generatePhase2to4Days(),
];

function generatePhase2to4Days() {
  const days = [];
  // Phase 2: Days 26-50
  const p2 = [
    { day:26, w:4, t:'Advanced DP', s:'Coin Change, Word Break', p:['Coin Change','Word Break'], mins:105 },
    { day:27, w:4, t:'Greedy Algorithms', s:'Jump Game, Merge Intervals, Task Scheduler', p:['Jump Game','Merge Intervals','Task Scheduler'], mins:120 },
    { day:28, w:5, t:'Java Internals Deep Dive', s:'JVM Architecture, Class Loading, Memory Model', p:[], mins:120 },
    { day:29, w:5, t:'Java Concurrency Advanced', s:'CompletableFuture, ConcurrentHashMap, Atomic', p:[], mins:125 },
    { day:30, w:5, t:'Spring Boot Deep Dive', s:'Auto-config, Bean lifecycle, AOP, Transactions', p:[], mins:115 },
    { day:31, w:5, t:'Spring Boot REST API', s:'Validation, Exception handling, Versioning', p:[], mins:110 },
    { day:32, w:5, t:'Spring Security & JWT', s:'Auth flow, OAuth2, Method-level security', p:[], mins:105 },
    { day:33, w:5, t:'Database & JPA Deep Dive', s:'N+1 problem, Caching, Query optimization', p:[], mins:120 },
    { day:34, w:6, t:'Union Find & Segment Trees', s:'Disjoint Set, Range queries', p:['Connected Components','Segment Tree'], mins:125 },
    { day:35, w:6, t:'Monotonic Stack', s:'Daily Temperatures, Histogram', p:['Daily Temperatures','Largest Rectangle'], mins:110 },
    { day:36, w:6, t:'Bit Manipulation', s:'Single Number, Counting Bits', p:['Single Number','Counting Bits'], mins:65 },
    { day:37, w:6, t:'Design Patterns', s:'Singleton, Factory, Builder, Observer, Strategy', p:[], mins:110 },
    { day:38, w:6, t:'Week 6 Review + Mock Coding', s:'Timed practice, Java Q&A drill', p:[], mins:135 },
    { day:39, w:7, t:'LLD — Part 1', s:'Parking Lot, Elevator System', p:['Parking Lot Design','Elevator Design'], mins:130 },
    { day:40, w:7, t:'LLD — Part 2', s:'LRU Cache, Rate Limiter', p:['LRU Cache','Rate Limiter Design'], mins:90 },
    { day:41, w:7, t:'System Design Fundamentals', s:'Scalability, Load Balancing, Caching, Sharding', p:[], mins:120 },
    { day:42, w:7, t:'System Design — URL Shortener', s:'Full design walkthrough with numbers', p:[], mins:105 },
    { day:43, w:7, t:'System Design — Rate Limiter & Notifications', s:'Distributed rate limiting, push notifications', p:[], mins:105 },
    { day:44, w:8, t:'System Design — Instagram/Flipkart Feed', s:'News feed, fanout, media storage', p:[], mins:100 },
    { day:45, w:8, t:'Docker & Kubernetes Deep Dive', s:'Container internals, K8s architecture, scaling', p:[], mins:115 },
    { day:46, w:8, t:'CI/CD & Infrastructure as Code', s:'Jenkins/GitHub Actions, Terraform, Helm, GitOps', p:[], mins:115 },
    { day:47, w:8, t:'Microservices Patterns', s:'Service Discovery, Circuit Breaker, Saga, API Gateway', p:[], mins:105 },
    { day:48, w:8, t:'Kafka & Event-Driven Architecture', s:'Producers, consumers, exactly-once', p:[], mins:105 },
    { day:49, w:9, t:'Mock System Design + Java Review', s:'Practice end-to-end system design', p:[], mins:105 },
    { day:50, w:9, t:'Phase 2 Assessment', s:'Self-evaluation, identify gaps', p:[], mins:155 },
  ];
  for (const d of p2) {
    days.push({
      day: d.day, week: d.w, phase: 'phase2',
      topic: d.t, subtopic: d.s,
      study: [
        ...(d.p.length > 0 ? [{ type:'code', title: d.p[0], difficulty:'Medium', duration:40, why:'Key practice problem for this topic.' }] : []),
        { type:'concept', title: `Study: ${d.s}`, duration: d.mins - (d.p.length * 40), why:'Deep understanding of this topic is essential for senior-level interviews.' },
        ...(d.p.length > 1 ? [{ type:'code', title: d.p[1], difficulty:'Medium', duration:40, why:'Additional practice reinforces the pattern.' }] : []),
      ],
      totalMinutes: d.mins,
      problems: d.p,
    });
  }

  // Phase 3: Days 51-65
  const p3 = [
    { day:51, w:9, t:'System Design — Chat System', s:'WebSocket, message storage, encryption', mins:100 },
    { day:52, w:9, t:'System Design — E-commerce', s:'Catalog, cart, checkout, payment, inventory', mins:115 },
    { day:53, w:9, t:'System Design — Streaming Platform', s:'Transcoding, CDN, adaptive bitrate, live', mins:105 },
    { day:54, w:10, t:'Spring Boot Microservices Project', s:'3 services, circuit breaker, distributed tracing', mins:120 },
    { day:55, w:10, t:'Performance Optimization', s:'JVM tuning, profiling, query optimization, caching', mins:115 },
    { day:56, w:10, t:'Testing Strategy', s:'JUnit, Mockito, Testcontainers, contract testing', mins:95 },
    { day:57, w:10, t:'Coding Practice — Mixed', s:'Insert Interval, Design Twitter, Trapping Rain Water', mins:105, p:['Insert Interval','Design Twitter','Trapping Rain Water'] },
    { day:58, w:10, t:'Coding Practice — Graph & DP', s:'Course Schedule II, Longest Palindrome, Word Ladder II', mins:130, p:['Course Schedule II','Longest Palindromic Substring','Word Ladder II'] },
    { day:59, w:11, t:'Behavioral Interview Prep', s:'STAR method, leadership principles, common questions', mins:105 },
    { day:60, w:11, t:'Salary Negotiation & Company Research', s:'30 LPA breakdown, negotiation tactics', mins:100 },
    { day:61, w:11, t:'Coding — String & Array Hard', s:'Longest Valid Parentheses, First Missing Positive, Median of Two', mins:140, p:['Longest Valid Parentheses','First Missing Positive','Median of Two Sorted Arrays'] },
    { day:62, w:11, t:'Coding — Tree & Graph Hard', s:'Binary Tree Camera, Alien Dictionary, Word Search', mins:115, p:['Binary Tree Camera','Alien Dictionary','Word Search'] },
    { day:63, w:11, t:'DevOps & Cloud Interview Prep', s:'AWS services, monitoring, incident response, SLA/SLO', mins:100 },
    { day:64, w:12, t:'Full Mock — Coding', s:'2 medium + 1 hard, timed', mins:120 },
    { day:65, w:12, t:'Full Mock — System Design', s:'Notification system + metrics system', mins:105 },
  ];
  for (const d of p3) {
    days.push({
      day: d.day, week: d.w, phase: 'phase3',
      topic: d.t, subtopic: d.s,
      study: [
        ...(d.p ? d.p.map((title, i) => ({ type:'code', title, difficulty: i < 2 ? 'Medium' : 'Hard', duration:35, why:'Key problem for this practice session.' })) : []),
        { type:'concept', title: `Study: ${d.s}`, duration: d.mins - ((d.p?.length || 0) * 35), why:'Essential knowledge for senior-level interviews.' },
      ],
      totalMinutes: d.mins,
      problems: d.p || [],
    });
  }

  // Phase 4: Days 66-80
  const p4 = [
    { day:66, w:12, t:'Amazon Interview Prep', s:'Leadership Principles, Amazon-specific questions', mins:110 },
    { day:67, w:12, t:'Google/Microsoft Prep', s:'Algo-heavy coding, Googleyness', mins:120 },
    { day:68, w:13, t:'Flipkart/Myntra Prep', s:'E-commerce specific, flash sales, Indian market', mins:105 },
    { day:69, w:13, t:'Nike/SolarWinds/Jio Hotstar Prep', s:'Company-specific preparation', mins:105 },
    { day:70, w:13, t:'Coding Marathon — 6 Problems', s:'Speed and accuracy drill', mins:200 },
    { day:71, w:13, t:'Full Mock Interview Day', s:'4-round simulation', mins:180 },
    { day:72, w:14, t:'Weak Area Remediation', s:'Focus on weakest 2 areas', mins:140 },
    { day:73, w:14, t:'Advanced System Design', s:'Distributed ID, Consistent Hashing, Distributed Rate Limiter', mins:100 },
    { day:74, w:14, t:'Resume & Profile Optimization', s:'Resume, LinkedIn, GitHub, application strategy', mins:95 },
    { day:75, w:14, t:'Final Coding Practice', s:'5 problems from all topics', mins:105, p:['Design HashMap','Implement Trie','LRU Cache','Merge K Sorted Lists','Trapping Rain Water'] },
    { day:76, w:15, t:'Mock Interview with Human', s:'Real human feedback via Pramp/friend', mins:105 },
    { day:77, w:15, t:'Mental Preparation', s:'Anxiety techniques, imposter syndrome, confidence', mins:90 },
    { day:78, w:15, t:'Light Review + Application Prep', s:'Final polish, referral requests, warm-up', mins:100 },
    { day:79, w:15, t:'Final Mock Interview', s:'Last simulation before real interviews', mins:90 },
    { day:80, w:15, t:'LAUNCH DAY — Start Applying!', s:'Submit applications, begin job search', mins:50 },
  ];
  for (const d of p4) {
    days.push({
      day: d.day, week: d.w, phase: 'phase4',
      topic: d.t, subtopic: d.s,
      study: [
        ...(d.p ? d.p.map((title, i) => ({ type:'code', title, difficulty:'Medium', duration:20, why:'Practice problem.' })) : []),
        { type:'planning', title: `Study: ${d.s}`, duration: d.mins - ((d.p?.length || 0) * 20), why:'Final preparation before interviews.' },
      ],
      totalMinutes: d.mins,
      problems: d.p || [],
    });
  }

  return days;
}

// Interview patterns
export const PATTERNS = {
  coding: [
    { name: 'Hash Map / Set', freq: 'Very High', desc: 'Lookup, counting, grouping, deduplication', problems: ['Two Sum', 'Group Anagrams', 'Top K Frequent'] },
    { name: 'Two Pointers', freq: 'High', desc: 'Sorted arrays, pair finding, palindrome check', problems: ['3Sum', 'Container With Most Water'] },
    { name: 'Sliding Window', freq: 'High', desc: 'Contiguous subarray/substring, min/max window', problems: ['Longest Substring', 'Minimum Window Substring'] },
    { name: 'Binary Search', freq: 'High', desc: 'Sorted data, search space reduction, answer space', problems: ['Rotated Array', 'Koko Bananas'] },
    { name: 'BFS / DFS', freq: 'Very High', desc: 'Trees, graphs, connected components, shortest path', problems: ['Number of Islands', 'Course Schedule'] },
    { name: 'Dynamic Programming', freq: 'High', desc: 'Optimal solution, overlapping subproblems', problems: ['Coin Change', 'LIS', 'Edit Distance'] },
    { name: 'Backtracking', freq: 'Medium', desc: 'Generating all solutions, permutations', problems: ['Subsets', 'N-Queens', 'Combination Sum'] },
    { name: 'Heap / Priority Queue', freq: 'Medium', desc: 'Top K, median, merge K sorted', problems: ['Kth Largest', 'Merge K Lists', 'Find Median'] },
    { name: 'Monotonic Stack', freq: 'Medium', desc: 'Next greater/smaller element, histogram', problems: ['Daily Temperatures', 'Largest Rectangle'] },
    { name: 'Union Find', freq: 'Low-Med', desc: 'Connected components, dynamic connectivity', problems: ['Number of Provinces'] },
  ],
  systemDesign: [
    { name: 'Load Balancing', desc: 'Round Robin, Least Connections, Consistent Hashing' },
    { name: 'Caching', desc: 'Cache-Aside, Write-Through, Write-Behind. Redis.' },
    { name: 'Database Sharding', desc: 'Horizontal partitioning. Shard key selection critical.' },
    { name: 'Message Queue', desc: 'Kafka for events, RabbitMQ for tasks.' },
    { name: 'Circuit Breaker', desc: 'CLOSED → OPEN → HALF_OPEN. Resilience4j.' },
    { name: 'Saga Pattern', desc: 'Distributed transactions. Choreography or Orchestration.' },
    { name: 'CQRS', desc: 'Separate read/write models.' },
    { name: 'Event Sourcing', desc: 'Store events instead of state.' },
  ],
};

// Salary data
export const SALARY = {
  components: [
    { name: 'Base Salary', range: '18-22 LPA', pct: '60-70%', desc: 'Fixed monthly. Negotiate FIRST.', color: '#3b82f6' },
    { name: 'Variable/Bonus', range: '2-4 LPA', pct: '10-15%', desc: 'Performance-based. 10-20% of base.', color: '#22c55e' },
    { name: 'Stocks (RSU/ESOP)', range: '3-6 LPA', pct: '10-20%', desc: 'Vesting over 4 years. FAANG = real money.', color: '#8b5cf6' },
    { name: 'Benefits', range: '1-2 LPA', pct: '5-7%', desc: 'Insurance, PF, gratuity.', color: '#f97316' },
  ],
  tips: [
    'Always negotiate TOTAL compensation, not just base',
    'RSUs at public companies = real money',
    'ESOPs at startups = potential money (higher risk)',
    'Joining bonus (1-3 LPA) is negotiable',
    'Check levels.fyi for company-specific data',
    'Never give a number first — let them offer',
    'Ask for 48-72 hours to decide',
  ],
};
