/**
 * Absolute-path entry for a Host whose composed directory picker serves only
 * the browse capability: `uiWorkspace.pickDirectory()` is the native chooser
 * and rejects in that composition (for example `dsh web` on Linux, where the
 * picker falls back to `browse` because no zenity/kdialog is available).
 *
 * The dialog stages the same absolute path the native chooser would have
 * returned, so the trust confirmation and the add request that follow it stay
 * unchanged. It is never shown when the native chooser answers: macOS and
 * Windows Desktop keep their OS dialog and this surface stays unrendered.
 *
 * @module @dsh-electron/dsh-plugin-multi-root-workspace/client/add-root-manual
 */
import { useState, type KeyboardEvent, type ReactNode } from 'react'
import { Input, Modal } from '@deepseek-ai/dsh-client-ui-primitives'
import { SshButton as Button } from './panel-buttons.tsx'
import type { Translate } from './WorkspaceFoldersAction.tsx'

/** Props of the manual fallback dialog. */
export interface AddRootManualProps {
  /** Bound translator for this plugin's namespace. */
  readonly t: Translate
  /** Dismiss the fallback without staging a path. */
  readonly onCancel: () => void
  /** Stage the entered absolute path for the trust confirmation. */
  readonly onConfirm: (path: string) => void
}

/**
 * Render the manual absolute-path dialog.
 * @param props - translator and the two outcomes.
 * @returns the modal, mounted only while the fallback is open.
 */
export function AddRootManual(props: AddRootManualProps): ReactNode {
  const { t } = props
  const [path, setPath] = useState('')
  const trimmed = path.trim()
  const submit = (): void => {
    if (trimmed !== '') props.onConfirm(trimmed)
  }
  return (
    <Modal
      open
      title={t('panel.addManual')}
      closeLabel={t('panel.close')}
      onClose={props.onCancel}
      className="mrfw-trustDialog"
      footer={(
        <div className="mrfw-sshRowActions">
          <Button variant="ghost" onClick={props.onCancel}>{t('panel.aliasCancel')}</Button>
          <Button variant="primary" disabled={trimmed === ''} onClick={submit}>{t('panel.addConfirm')}</Button>
        </div>
      )}
    >
      <Input
        className="mrfw-input"
        autoFocus
        aria-label={t('panel.addManual')}
        placeholder="/absolute/path"
        value={path}
        onChange={event => setPath(event.currentTarget.value)}
        onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
          if (event.key !== 'Enter') return
          event.preventDefault()
          submit()
        }}
      />
    </Modal>
  )
}
