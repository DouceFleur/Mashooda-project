import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import ComingSoon from './pages/ComingSoon.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        {/* Écrans D2 à D8 : intégrés un par un */}
        <Route path="/catalogue" element={<ComingSoon title="Catalogue" />} />
        <Route path="/produit/:slug" element={<ComingSoon title="Fiche produit" />} />
        <Route path="/coffret" element={<ComingSoon title="Coffret cadeau" />} />
        <Route path="/panier" element={<ComingSoon title="Panier" />} />
        <Route path="/commande" element={<ComingSoon title="Commande" />} />
        <Route path="/recu" element={<ComingSoon title="Reçu électronique" />} />
        <Route path="/compte" element={<ComingSoon title="Mon compte" />} />
        <Route path="*" element={<ComingSoon title="Page introuvable" />} />
      </Route>
    </Routes>
  )
}
