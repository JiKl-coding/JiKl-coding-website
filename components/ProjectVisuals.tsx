import { Fragment } from 'react'
import { FaCalculator, FaCheckCircle, FaFileInvoice, FaMagic } from 'react-icons/fa'

const stepIcons = [FaFileInvoice, FaMagic, FaCheckCircle, FaCalculator]

/** Neutral illustration for the private accounting portals (no client names or data). */
export function AccountingVisual({ steps }: { steps: readonly string[] }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-1.5 sm:gap-4 p-2 sm:p-4 bg-[var(--panel)] text-[var(--panel-text)]">
      {steps.map((step, i) => {
        const Icon = stepIcons[i]
        return (
          <Fragment key={step}>
            {i > 0 && <span aria-hidden="true" className="opacity-50">→</span>}
            <div className="flex flex-col items-center gap-3">
              <Icon aria-hidden="true" className="text-3xl sm:text-5xl" />
              <span className="text-[0.625rem] sm:text-sm lg:text-xs xl:text-sm whitespace-nowrap">{step}</span>
            </div>
          </Fragment>
        )
      })}
    </div>
  )
}

const commands = ['git new feature', 'git sw bugfix', 'git up', 'git done']

/** Terminal sample for git-tools; every command has its comment. */
export function GitToolsVisual({ comments }: { comments: readonly string[] }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2 sm:gap-4 p-4 sm:p-8 bg-[var(--panel)] text-[var(--panel-text)] text-xs sm:text-base text-left">
      {commands.map((command, i) => (
        <div key={command}>
          <p className="opacity-60"># {comments[i]}</p>
          <p>
            <span aria-hidden="true" className="opacity-60">$ </span>
            {command}
          </p>
        </div>
      ))}
    </div>
  )
}
