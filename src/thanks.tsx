import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MailCheck } from 'lucide-react'
import '@fontsource-variable/lexend'
import '@fontsource/young-serif/latin-400.css'
import './styles/tokens.css'
import './styles/base.css'
import './components/ui.css'
import './thanks.css'
import logo from './assets/teia-logo.png'
import { WHATSAPP_GROUP_URL } from './config'

// simple-icons' WhatsApp path, inlined so this page doesn't pull the whole icon set.
const WHATSAPP_ICON = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'

// Post-purchase page, served at an unguessable URL (see obrigado-rxgjq9uafb.html).
function Thanks() {
  return (
    <main className="thanks">
      <div className="rail thanks__rail">
        <img className="thanks__logo" src={logo} alt="Teia de Saberes" width={283} height={120} />
        <p className="thanks__eyebrow">Compra confirmada</p>
        <h1 className="thanks__title">
          Parabéns pela decisão! <span className="accent">Boas-vindas ao time.</span>
        </h1>
        <p className="thanks__lede">Assista à mensagem da Ana Paula e entre no grupo exclusivo da turma.</p>

        <div className="thanks__video">
          <video src="/video/boas-vindas.mp4" poster="/video/boas-vindas.jpg" controls playsInline preload="metadata" aria-label="Mensagem de boas-vindas da Ana Paula" />
        </div>

        <a className="btn thanks__wa" href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden width={24} height={24}>
            <path d={WHATSAPP_ICON} />
          </svg>
          <span>Entrar no grupo do WhatsApp</span>
        </a>

        <aside className="thanks__note">
          <MailCheck aria-hidden size={24} strokeWidth={1.75} />
          <p>
            Seu <strong>login e senha</strong> chegam no e-mail da compra. Não achou? Confira a caixa de entrada, o <strong>spam</strong> e a{' '}
            <strong>lixeira</strong>.
          </p>
        </aside>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Thanks />
  </StrictMode>,
)
