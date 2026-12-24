import { BfsDfsVisualizer } from './bfs-dfs-visualizer'
import { BinarySearchVisualizer } from './binary-search-visualizer'
import { SortingVisualizer } from './sorting-visualizer'
import { StackQueueVisualizer } from './stack-queue-visualizer'

export function DsaVisualizer({ slug }: { slug: string }) {
  if (slug === 'sorting-algorithms') return <SortingVisualizer />
  if (slug === 'binary-search') return <BinarySearchVisualizer />
  if (slug === 'graphs-bfs-dfs') return <BfsDfsVisualizer />
  if (slug === 'stacks-and-queues') return <StackQueueVisualizer />
  return null
}
