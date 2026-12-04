import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import AssistantButton from './AssistantButton.jsx'

export default function Layout() {
  return (
    <>
      {/* Le compteur du panier sera relié à l'état du panier avec l'écran D5 */}
      <Header cartCount={3} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <AssistantButton />
    </>
  )
}
