import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


import AdoptionPage from './components/adoption-page/AdoptionPage.jsx'
import AnimalProfilePage from './components/animal-profile-page/AnimalProfilePage.jsx'
import DonationPage from './components/donation-page/DonationPage.jsx'
import AboutUsPage from './components/aboutus-page/AboutUsPage.jsx'
import NotFoundPage from './components/notfound-page/NotFoundPage.jsx'

import AdminLoginPage from './components/admin-login-page/AdminLoginPage.jsx'
import AdminPage from './components/admin-page/AdminPage.jsx'
import AdminEditAnimalPage from './components/admin-edit-animal-page/AdminEditAnimalPage.jsx'
import AdminAgregarMascota from './components/admin-add-animal-page/AdminAgregarMascota.jsx'

import ProtectedRoute from './components/others/ProtectedRoute.jsx'
import FavoritesPage from './components/favorite-page/FavoritesPage.jsx'

import { FavoritesProvider } from './components/favorite-page/FavoritesContext.jsx'

import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  return(
    <>
      <FavoritesProvider>
        <BrowserRouter>
          <Routes>
            <Route path="*" element={<NotFoundPage />} />
          <Route path="/" element={<AdoptionPage />} />
          <Route path="/perfil/:id" element={<AnimalProfilePage />} />
          <Route path="/donacion" element={<DonationPage />} />
          <Route path="/sobre-nosotros" element={<AboutUsPage />} />
          <Route path="/favoritos" element={<FavoritesPage />} />

          <Route path="/login" element={<AdminLoginPage />} />

          {/* Rutas protegidas: solo para administradores con sesión iniciada */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin-mascotas" element={<AdminPage />} />
            <Route path="/admin-mascotas/editar/:id" element={<AdminEditAnimalPage />} />
            <Route path="/admin-mascotas/agregar" element={<AdminAgregarMascota />} />
          </Route>

          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </>
  )
}


export default App