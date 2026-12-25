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

export function DsaVisualizer({ slug }: { slug: string }) {
  if (slug === 'big-o-notation') return <ComplexityLab />
  if (slug === 'sorting-algorithms') return <SortingVisualizer />
  if (slug === 'binary-search') return <BinarySearchVisualizer />
  if (slug === 'recursion') return <RecursionVisualizer />
  if (slug === 'linked-lists') return <LinkedListVisualizer />
  if (slug === 'graphs-bfs-dfs') return <BfsDfsVisualizer />
  if (slug === 'graph-algorithms') return <DijkstraVisualizer />
  if (slug === 'stacks-and-queues') return <StackQueueVisualizer />
  if (slug === 'two-pointers') return <TwoPointersVisualizer />
  if (slug === 'sliding-window') return <SlidingWindowVisualizer />
  if (slug === 'prefix-sums') return <PrefixSumVisualizer />
  if (slug === 'trees-and-traversals' || slug === 'binary-search-trees') return <TreeVisualizer />
  if (slug === 'heaps-and-priority-queues') return <HeapVisualizer />
  if (slug === 'dynamic-programming') return <DpVisualizer />
  return null
}
