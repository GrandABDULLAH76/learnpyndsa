import { BfsDfsVisualizer } from './bfs-dfs-visualizer'
import { BinarySearchVisualizer } from './binary-search-visualizer'
import { DpVisualizer } from './dp-visualizer'
import { SlidingWindowVisualizer } from './sliding-window-visualizer'
import { SortingVisualizer } from './sorting-visualizer'
import { StackQueueVisualizer } from './stack-queue-visualizer'
import { TwoPointersVisualizer } from './two-pointers-visualizer'

export function DsaVisualizer({ slug }: { slug: string }) {
  if (slug === 'sorting-algorithms') return <SortingVisualizer />
  if (slug === 'binary-search') return <BinarySearchVisualizer />
  if (slug === 'graphs-bfs-dfs') return <BfsDfsVisualizer />
  if (slug === 'stacks-and-queues') return <StackQueueVisualizer />
  if (slug === 'two-pointers') return <TwoPointersVisualizer />
  if (slug === 'sliding-window') return <SlidingWindowVisualizer />
  if (slug === 'dynamic-programming') return <DpVisualizer />
  return null
}
