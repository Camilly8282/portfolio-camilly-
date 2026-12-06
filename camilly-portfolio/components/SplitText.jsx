import { Fragment } from 'react'

/** Divide um texto em palavras > máscara > letras, para animar letra por letra. Leitores de tela leem o texto inteiro. */
export default function SplitText({ text, className = '', as: Tag = 'span' }) {
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="split-word" aria-hidden="true">
            <span className="split-mask">
              {[...w].map((ch, ci) => (
                <span key={ci} className="split-char">
                  {ch}
                </span>
              ))}
            </span>
          </span>
          {wi < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
