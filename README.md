# a-z-striver

A place to practice JavaScript and Python. Keep solutions in the matching folder:

- `javascript/` for `.js` files
- `python/` for `.py` files

## Requirements

Install Node.js and Python, and make sure `node` and the Python launcher `py`
work in a terminal. In VS Code, the recommended Python extension provides
Python language support.

## Run a file

Open a terminal in the repository and run:

```powershell
node javascript\hello.js
py python\hello.py
```

In VS Code, open a JavaScript or Python file and choose **Terminal: Run Task**
from the Command Palette, then select **Run JavaScript file** or
**Run Python file**.

Add your own practice files to the appropriate folder and run them the same
way. No extra packages or project setup are needed for the starter examples.

## JavaScript and Python DSA cheatsheet

This covers frequently used built-in methods and common data-structure and
algorithm operations, not every method in either language's standard library.
Complexities are typical; actual runtime can depend on the engine, input, and
implementation.

### Complexity notation

Let `n` be the number of items, `k` the number of items returned or copied,
`m` a second input size, `V` the number of graph vertices, `E` the number of
graph edges, `L` a string or word length, and `output` the size of the produced
result.

| Complexity | Meaning |
| --- | --- |
| `O(1)` | Constant time |
| `O(log n)` | Logarithmic; typically halves the search space each step |
| `O(n)` | Linear in the input size |
| `O(n log n)` | Common complexity for comparison sorting |
| `O(V + E)` | Linear in the size of an adjacency-list graph |

**Amortized** means the stated cost is averaged over a sequence of operations.
**Average/expected** hash-table costs are usually `O(1)`, but can degrade to
`O(n)` in pathological cases.

### Strings

| Operation | JavaScript | Python | Typical time |
| --- | --- | --- | --- |
| Length | `s.length` | `len(s)` | `O(1)` |
| Character at index | `s[i]`, `s.charAt(i)` | `s[i]` | `O(1)` |
| Find substring | `s.includes(x)`, `s.indexOf(x)` | `x in s`, `s.find(x)` | Usually `O(n)`; implementation-dependent |
| Slice | `s.slice(a, b)` | `s[a:b]` | `O(k)` for copied result |
| Split | `s.split(sep)` | `s.split(sep)` | `O(n + output)` |
| Join strings | `parts.join(sep)` | `sep.join(parts)` | `O(total output)` |
| Change case | `s.toLowerCase()` | `s.lower()`, `s.upper()` | `O(n)` |
| Trim whitespace | `s.trim()` | `s.strip()` | `O(n)` worst case |
| Replace | `s.replace(a, b)` | `s.replace(a, b)` | Usually `O(n + output)` for literal replacement; regex cost varies |

Strings are immutable in both languages: building a new string generally costs
time proportional to the output size.

### Arrays and lists

| Operation | JavaScript array | Python list | Typical time |
| --- | --- | --- | --- |
| Read/update by index | `a[i]` | `a[i]` | `O(1)` |
| Search for value | `includes(x)`, `indexOf(x)` | `x in a`, `a.index(x)` | `O(n)` |
| Add to end | `push(x)` | `append(x)` | `O(1)` amortized |
| Remove from end | `pop()` | `pop()` | `O(1)` |
| Add/remove at front | `unshift(x)`, `shift()` | `insert(0, x)`, `pop(0)` | `O(n)` |
| Insert/delete by index | `splice(i, ...)` | `insert(i, x)`, `pop(i)`, `del a[i]` | `O(n)` due to shifting |
| Copy a slice | `slice(a, b)` | `a[i:j]` | `O(k)` |
| Transform/filter/reduce | `map`, `filter`, `reduce` | comprehension, `map` / `filter` when consumed, `functools.reduce` | `O(n)` plus callback work |
| Reverse in place | `reverse()` | `reverse()` | `O(n)` |
| Sort in place | `sort(...)` | `sort(...)` | JS: typically `O(n log n)`, implementation-dependent; Python: Timsort, `O(n)` best and `O(n log n)` worst |
| Create a sorted copy | `toSorted(...)` | `sorted(a)` | Usually `O(n log n)` time, `O(n)` extra space |
| Concatenate | `concat(b)`, `[...a, ...b]` | `a + b`, `[*a, *b]` | `O(n + m)` |

JavaScript arrays and Python lists are dynamic arrays. Avoid repeatedly adding
or removing at the front for queue workloads; each such operation shifts
remaining items.

### Maps, dictionaries, and sets

| Operation | JavaScript `Map` / `Set` | Python `dict` / `set` | Typical time |
| --- | --- | --- | --- |
| Lookup / membership | `map.get(k)`, `map.has(k)`, `set.has(x)` | `d[k]`, `k in d`, `x in s` | Average/expected `O(1)` |
| Insert / update | `map.set(k, v)`, `set.add(x)` | `d[k] = v`, `s.add(x)` | Average/expected `O(1)` |
| Delete | `map.delete(k)`, `set.delete(x)` | `del d[k]`, `s.remove(x)` / `s.discard(x)` | Average/expected `O(1)` |
| Iterate all entries | `map`, `set` iteration | `d.items()`, `d`, `s` | `O(n)` |
| Build from `n` items | repeated `set` / `add` | repeated assignment / `add` | Average/expected `O(n)` |

Python dictionaries preserve insertion order; Python sets do not promise a
useful iteration order. JavaScript `Map` and `Set` iterate in insertion order.
Use a `Map` rather than a plain JavaScript object when keys may be values other
than strings or symbols.

### Core data structures

| Structure / operation | JavaScript | Python | Time |
| --- | --- | --- | --- |
| Stack push / pop | Array `push` / `pop` | List `append` / `pop` | `O(1)` amortized / `O(1)` |
| Queue enqueue / dequeue | Use a head index or deque implementation; `shift()` is `O(n)` | `collections.deque.append` / `popleft` | `O(1)` per operation with a suitable queue |
| Deque add/remove at either end | Use a deque implementation | `collections.deque` methods | `O(1)` |
| Binary heap peek | Custom heap root | `heapq` list at index `0` | `O(1)` |
| Binary heap push / pop | Custom heap | `heapq.heappush` / `heapq.heappop` | `O(log n)` |
| Build heap | Custom heapify | `heapq.heapify` | `O(n)` |
| Linked-list search / index | Walk nodes | Walk nodes | `O(n)` |
| Linked-list insert/delete at known position | Update neighboring pointers | Update neighboring pointers | `O(1)` when the required node references are known |
| Balanced search-tree lookup/insert/delete | Use a library/custom tree | Use a library/custom tree | `O(log n)` |
| Unbalanced BST lookup/insert/delete | Custom tree | Custom tree | Average `O(log n)`, worst `O(n)` |
| Trie lookup/insert | Custom trie | Custom trie | `O(L)` |

Python's standard library includes `heapq` and `collections.deque`. JavaScript
does not have a built-in priority queue or deque; for frequent queue/heap work,
use a suitable implementation rather than repeatedly shifting an array.

### Common algorithms

| Algorithm | Time | Extra space | Notes |
| --- | --- | --- | --- |
| Linear search | `O(n)` | `O(1)` | Works on unsorted data |
| Binary search | `O(log n)` | `O(1)` iterative | Requires sorted data |
| Insert into sorted array/list | `O(n)` | `O(1)` in-place | Finding the position may be `O(log n)`; shifting is still `O(n)` |
| Merge sort | `O(n log n)` | `O(n)` | Predictable comparison-sort bound |
| Quicksort | Average `O(n log n)`, worst `O(n^2)` | Average `O(log n)` recursion | Pivot choice affects performance |
| BFS / DFS with adjacency list | `O(V + E)` | `O(V)` | Visit each vertex and edge a constant number of times |
| BFS / DFS with adjacency matrix | `O(V^2)` | `O(V)` | Scanning neighbors costs `O(V)` per vertex |
| Prefix-sum build / range sum | Build `O(n)`, query `O(1)` | `O(n)` | Range-sum query after preprocessing |
| Union-find operation | Amortized `O(α(n))` | `O(n)` total structure | With path compression and union by rank/size; `α` grows extremely slowly |
| Dynamic programming | `O(states × work per state)` | Often `O(states)` | Count unique states and work per state; space can be optimized |

## TypeScript

Install the project's TypeScript tools with `npm install`. Check TypeScript
files with `npx tsc --noEmit`. With Node.js 22.18 or later, run a TypeScript
file directly when it uses erasable TypeScript syntax:

```powershell
node ".\CodingProblems\Pattern Problem\PatternProblem1\PatternProblem1.ts" 5
```

The final `5` is available in the script as `process.argv[2]`.

python ".\CodingProblems\Pattern Problem\PatternProblem4\PatternProblem4.py"
node ".\CodingProblems\Pattern Problem\PatternProblem5\PatternProblem5.ts" 5
