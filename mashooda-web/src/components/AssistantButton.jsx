import iconAssistant from '../assets/icons/assistant.svg'
import './AssistantButton.css'

/** Bouton flottant « Assistant Mashooda » (Figma 60:1982). */
export default function AssistantButton({ onClick }) {
  return (
    <button type="button" className="assistant-btn" onClick={onClick}>
      <img src={iconAssistant} alt="" width="24" height="24" />
      <span>Assistant Mashooda</span>
    </button>
  )
}
