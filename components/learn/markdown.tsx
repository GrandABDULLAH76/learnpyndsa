import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Children, isValidElement, type ReactNode } from 'react'
import { RunnableCode } from './runnable-code'
import { StaticCode } from './static-code'

function extractCode(children: ReactNode): { code: string; language: string } | null {
  const child = Children.toArray(children)[0]
  if (!isValidElement(child)) return null
  const props = child.props as { className?: string; children?: ReactNode }
  const language = /language-(\w+)/.exec(props.className ?? '')?.[1] ?? 'text'
  const code = String(props.children ?? '').replace(/\n$/, '')
  return { code, language }
}

export function Markdown({ children, className = '' }: { children: string; className?: string }) {
  return (
    <div className={`prose-lesson ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          pre({ children }) {
            const block = extractCode(children)
            if (!block) return <pre>{children}</pre>
            if (block.language === 'python') return <RunnableCode initial={block.code} />
            return <StaticCode code={block.code} language={block.language} />
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
