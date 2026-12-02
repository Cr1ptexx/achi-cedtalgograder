# My solutions

C++17 solutions to the algorithm course problems on the Algo Lab site (problems from the CEDT grader).
Each file starts with a short header (problem, chapter, level, the key idea), and only solutions that pass
every local test are kept here (sample + grader + generated tests).

> Statements and test data are course material and are **not** included here; only my own code.

## How this folder is filled

```bash
# 1) write your solution in the practice folder (D:\DataAlgo\algo\<chapter>\<problem>\<problem>.cpp)
# 2) run the local judge with Ctrl+Shift+B in VS Code until every test is AC
# 3) copy the finished ones in (empty and failing files are skipped automatically)
node scripts/sync-solutions.mjs
```

Add `--force` to overwrite a copy that is already here. After syncing, add a line about the complexity or a
trap you hit at the top of the file: that is the part that shows how you think.

## Solutions

<!-- solutions:start -->

### 01 brute-force

| Problem | My idea |
|---|---|
| [Permutation with Constraint](01-brute-force/a64_q1_permu_before.cpp) |  |
| [Tower Defense](01-brute-force/a65_q1_tower_defense.cpp) |  |
| [Day Cover](01-brute-force/a66_q1a_day_cover.cpp) |  |

### 02 sorting

| Problem | My idea |
|---|---|
| [3 Values Sort](02-sorting/ex04m1_sort.cpp) |  |
| [Insertion Sort Count](02-sorting/a66_q2a_insertion_count.cpp) |  |
| [Huge Array](02-sorting/a65_q2a_huge_array.cpp) |  |

### 03 recursion

| Problem | My idea |
|---|---|
| [Consecutive Ones](03-recursion/ex00e5.cpp) |  |

### 04 divide-conquer

| Problem | My idea |
|---|---|
| [Larger Restaurant](04-divide-conquer/ex01m3.cpp) |  |
| [Matrix Modulo](04-divide-conquer/a60_q1_matmod.cpp) |  |
| [Recursive Matrix](04-divide-conquer/a62_q1a_recur.cpp) |  |
| [ตรวจจับไวรัส](04-divide-conquer/a62_q1b_virus.cpp) |  |
| [Lawn Mowing](04-divide-conquer/a64_q1_lawn_mowing.cpp) |  |

### 05 dp

| Problem | My idea |
|---|---|
| [Binomial Coefficient](05-dp/ex02e2_cnk.cpp) |  |
| [Number Triangles](05-dp/ex02m1_triangle.cpp) |  |
| [Longest Common Subsequence](05-dp/ex03e1_lcs.cpp) |  |
| [Diagonal Sum](05-dp/a60b_q1_diagsum.cpp) |  |
| [Hidden Palindrome](05-dp/da68_f_hidden_palindrome.cpp) |  |
| [SackKnap](05-dp/da68_f2_sackknap.cpp) |  |

### 06 greedy

| Problem | My idea |
|---|---|
| [Interval Selection (a58)](06-greedy/a58_m_p4.cpp) |  |
| [Fractional Knapsack](06-greedy/ex04e2_fknapsack.cpp) |  |
| [Buffet](06-greedy/a60b_mid_p1_buffet.cpp) |  |
| [Welcome to the dungeon](06-greedy/da67_m2_dungeon.cpp) |  |

### 07 graph

| Problem | My idea |
|---|---|
| [Degree in Graph](07-graph/a65_q0_degrees.cpp) |  |
| [Connected Component](07-graph/a60a_q3_component.cpp) |  |
| [Connection](07-graph/ex05m2_connection.cpp) |  |
| [กราฟเส้นตรง](07-graph/a62_q2a_line_graph.cpp) |  |
| [Detecting Cycle](07-graph/ex05m1_cycle.cpp) |  |
| [Pandemic](07-graph/a62_q2a_pandemic.cpp) |  |

### 08 shortest-path

| Problem | My idea |
|---|---|
| [Columbia](08-shortest-path/ex06e3_columbia.cpp) |  |
| [เมืองไกลสุด](08-shortest-path/a61_q2_farthest.cpp) |  |
| [Cable Company (MST)](08-shortest-path/ex06e1_cable.cpp) |  |
| [XOR Road (MST)](08-shortest-path/a60a_q3_xor_road.cpp) |  |
| [Internet Provider (MST)](08-shortest-path/da68_f_internet_provider.cpp) |  |
| [เมืองปิด](08-shortest-path/da68_f2_closed_city.cpp) |  |

<!-- solutions:end -->
