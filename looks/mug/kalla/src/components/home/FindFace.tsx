import { useState } from 'react'
import { brand } from '../../config/brand'
import { BASE58, faceFor, short } from '../../lib/traders'
import { Icon } from '../Icon'
import { Modal } from '../Modal'

/** Opens the Find my face dialog from anywhere on the page. */
export const openFindFace = () => window.dispatchEvent(new Event('mug:find'))

/** Paste any Solana address and see the face it draws. Nothing is signed or sent. */
export function FindFace({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [value, setValue] = useState('')
  const [wallet, setWallet] = useState('')
  const [error, setError] = useState('')
  const art = wallet ? faceFor(wallet) : null
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const v = value.trim()
    if (!BASE58.test(v)) {
      setError('That is not a Solana address. Paste the public address from your wallet.')
      setWallet('')
      return
    }
    setError('')
    setWallet(v)
  }
  return (
    <Modal id="find-face" open={open} onClose={onClose} labelledBy="find-title" className="find-face">
      <button className="round dismiss" type="button" aria-label="Close" data-close>
        <Icon name="close" />
      </button>
      <div className="ff">
        <h2 id="find-title">
          Find <em>your face</em>
        </h2>
        <p>Paste a public Solana address. The same wallet always draws the same face.</p>
        <form onSubmit={submit} className="ff-form">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Wallet address"
            spellCheck={false}
            autoComplete="off"
            aria-label="Solana wallet address"
          />
          <button className="btn dark small" type="submit">
            Draw
          </button>
        </form>
        {error && <p className="ff-error">{error}</p>}
        {art && (
          <figure className="ff-card">
            <img className="pixel" src={art.src} alt={'Face of ' + short(wallet)} />
            <figcaption>
              <b>
                ${brand.root.ticker} <span>{short(wallet)}</span>
              </b>
              <a href={art.src} download={'mug-' + wallet.slice(0, 6) + '.png'}>
                Save PNG
              </a>
            </figcaption>
          </figure>
        )}
      </div>
    </Modal>
  )
}
