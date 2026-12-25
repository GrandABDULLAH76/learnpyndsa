'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { BfsDfsVisualizer } from './bfs-dfs-visualizer'
import { BinarySearchVisualizer } from './binary-search-visualizer'
import { ComplexityLab } from './complexity-lab'
import { DijkstraVisualizer } from './dijkstra-visualizer'
import { DpVisualizer } from './dp-visualizer'
import { HeapVisualizer } from './heap-visualizer'
import { LinkedListVisualizer } from './linked-list-visualizer'
import { PrefixSumVisualizer } from './prefix-sum-visualizer'
import { RecursionVisualizer } from './recursion-visualizer'
import { SlidingWindowVisualizer } from './sliding-window-visualizer'
import { SortingVisualizer } from './sorting-visualizer'
import { StackQueueVisualizer } from './stack-queue-visualizer'
import { TreeVisualizer } from './tree-visualizer'
import { TwoPointersVisualizer } from './two-pointers-visualizer'

const ITEMS = [
  {
    id: 'big-o',
    title: 'Big-O benchmark',
    category: 'Complexity',
    summary: 'Measure O(n²) vs O(n) live in Python as input size n scales.',
    lesson: '/learn/dsa/big-o-notation',
    render: () => <ComplexityLab />,
  },
  {
    id: 'sorting',
    title: 'Sorting algorithms',
    category: 'Sorting',
    summary: 'Step through Insertion, Selection, and Bubble Sort with live comparison and swap counts.',
    lesson: '/learn/dsa/sorting-algorithms',
    render: () => <SortingVisualizer />,
  },
  {
    id: 'binary-search',
    title: 'Binary search',
    category: 'Searching',
    summary: 'Pick a target and watch lo, mid, and hi halve the search range in O(log n).',
    lesson: '/learn/dsa/binary-search',
    render: () => <BinarySearchVisualizer />,
  },
  {
    id: 'two-pointers',
    title: 'Two pointers',
    category: 'Arrays',
    summary: 'See left and right pointers converge on a target pair sum in a sorted array.',
    lesson: '/learn/dsa/two-pointers',
    render: () => <TwoPointersVisualizer />,
  },
  {
    id: 'prefix-sums',
    title: 'Prefix sums',
    category: 'Arrays',
    summary: 'Precompute running totals and answer any range-sum query in O(1) with a single subtraction.',
    lesson: '/learn/dsa/prefix-sums',
    render: () => <PrefixSumVisualizer />,
  },
  {
    id: 'sliding-window',
    title: 'Sliding window',
    category: 'Arrays',
    summary: 'Slide a fixed-size window across an array and track the maximum sum in O(n).',
    lesson: '/learn/dsa/sliding-window',
    render: () => <SlidingWindowVisualizer />,
  },
  {
    id: 'stacks-queues',
    title: 'Stacks & queues',
    category: 'Structures',
    summary: 'Push, pop, enqueue, and dequeue interactively to compare LIFO and FIFO behavior.',
    lesson: '/learn/dsa/stacks-and-queues',
    render: () => <StackQueueVisualizer />,
  },
  {
    id: 'trees',
    title: 'BST traversals',
    category: 'Trees',
    summary: 'Compare Inorder, Preorder, Postorder, and Level-order traversals on a Binary Search Tree.',
    lesson: '/learn/dsa/trees-and-traversals',
    render: () => <TreeVisualizer />,
  },
  {
    id: 'heaps',
    title: 'Min-Heap',
    category: 'Heaps',
    summary: 'Push values and extract the minimum while watching the tree and backing array update together.',
    lesson: '/learn/dsa/heaps-and-priority-queues',
    render: () => <HeapVisualizer />,
  },
  {
    id: 'recursion',
    title: 'Recursion call stack',
    category: 'Recursion',
    summary: 'Watch fib(4) push and pop stack frames — and compare naive O(2ⁿ) vs memoization.',
    lesson: '/learn/dsa/recursion',
    render: () => <RecursionVisualizer />,
  },
  {
    id: 'linked-list',
    title: 'Linked list reversal',
    category: 'Structures',
    summary: 'Flip next pointers in place one node at a time in O(1) extra space.',
    lesson: '/learn/dsa/linked-lists',
    render: () => <LinkedListVisualizer />,
  },
  {
    id: 'bfs-dfs',
    title: 'BFS vs DFS',
    category: 'Graphs',
    summary: 'Toggle between queue-based BFS and stack-based DFS on a graph with live frontier state.',
    lesson: '/learn/dsa/graphs-bfs-dfs',
    render: () => <BfsDfsVisualizer />,
  },
  {
    id: 'dijkstra',
    title: 'Dijkstra shortest path',
    category: 'Graphs',
    summary: 'Watch weighted edge relaxation find the shortest distance from node 0.',
    lesson: '/learn/dsa/graph-algorithms',
    render: () => <DijkstraVisualizer />,
  },
  {
    id: 'dp',
    title: 'Dynamic programming',
    category: 'DP',
    summary: 'Fill the Coin Change DP table cell-by-cell and trace each optimal subproblem choice.',
    lesson: '/learn/dsa/dynamic-programming',
    render: () => <DpVisualizer />,
  },
] as const

export function VisualizersLab() {
  const [active, setActive] = useState<string>('all')
  const visible = active === 'all' ? ITEMS : ITEMS.filter((item) => item.id === active)

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter visualizers">
        <button
          type="button"
          aria-pressed={active === 'all'}
          onClick={() => setActive('all')}
          className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
            active === 'all' ? 'border-foreground bg-foreground text-background' : 'border-border bg-card hover:bg-muted'
          }`}
        >
          All ({ITEMS.length})
        </button>
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={active === item.id}
            onClick={() => setActive(item.id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
              active === item.id ? 'border-dsa bg-dsa text-white' : 'border-border bg-card hover:bg-muted'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="mt-10 space-y-12">
        {visible.map((item) => (
          <section key={item.id} id={item.id} aria-labelledby={`viz-${item.id}`} className="scroll-mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-dsa">{item.category}</p>
                <h2 id={`viz-${item.id}`} className="text-2xl font-semibold tracking-tight">
                  {item.title}
                </h2>
              </div>
              <Link href={item.lesson} className="inline-flex items-center gap-1 text-sm font-medium text-dsa hover:underline">
                Open lesson <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{item.summary}</p>
            {item.render()}
          </section>
        ))}
      </div>
    </div>
  )
}
