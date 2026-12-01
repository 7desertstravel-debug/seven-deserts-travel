import type { ReactNode } from 'react'

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-sand-900/40 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-sand-900">{title}</h3>
          <button type="button" onClick={onClose} className="text-sm text-sand-400 hover:text-sand-700">
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
