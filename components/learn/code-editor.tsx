'use client'

import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { EditorView, keymap } from '@codemirror/view'
import { Prec } from '@codemirror/state'
import { tags as t } from '@lezer/highlight'

const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.controlKeyword, t.definitionKeyword], color: '#f0a3ff' },
  { tag: [t.string, t.special(t.string)], color: '#a5e08a' },
  { tag: t.comment, color: '#7d8aa3', fontStyle: 'italic' },
  { tag: [t.number, t.bool, t.null], color: '#ffc27a' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: '#7cc4ff' },
  { tag: [t.definition(t.variableName), t.className], color: '#ffe08a' },
  { tag: [t.self, t.atom], color: '#ff9e9e' },
  { tag: t.operator, color: '#c7d0e0' },
])

const theme = EditorView.theme(
  {
    '&': { color: '#e8e6df', backgroundColor: 'transparent' },
    '.cm-content': { fontFamily: 'var(--font-mono)', padding: '12px 0', caretColor: '#fff' },
    '.cm-line': { padding: '0 14px' },
    '.cm-gutters': {
      backgroundColor: 'transparent',
      color: '#5b6780',
      border: 'none',
      fontFamily: 'var(--font-mono)',
    },
    '.cm-cursor': { borderLeftColor: '#fff' },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection': {
      backgroundColor: 'rgba(124,196,255,0.28) !important',
    },
    '.cm-scroller': { fontFamily: 'var(--font-mono)', lineHeight: '1.6' },
  },
  { dark: true },
)

export default function CodeEditor({
  value,
  onChange,
  onRun,
  readOnly = false,
  minHeight = '80px',
  maxHeight,
  label = 'Python code editor',
}: {
  value: string
  onChange?: (value: string) => void
  onRun?: () => void
  readOnly?: boolean
  minHeight?: string
  maxHeight?: string
  label?: string
}) {
  const runKeymap = Prec.highest(
    keymap.of([
      {
        key: 'Mod-Enter',
        run: () => {
          onRun?.()
          return true
        },
      },
    ]),
  )

  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      editable={!readOnly}
      theme="none"
      minHeight={minHeight}
      maxHeight={maxHeight}
      aria-label={label}
      basicSetup={{
        lineNumbers: true,
        foldGutter: false,
        highlightActiveLine: false,
        highlightActiveLineGutter: false,
        autocompletion: false,
        indentOnInput: true,
        bracketMatching: true,
        closeBrackets: true,
      }}
      extensions={[python(), syntaxHighlighting(highlight), theme, runKeymap]}
    />
  )
}
