import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'

import App from './App.tsx'

import { ThemeContextProvider } from './context/ThemeContext'
import { SettingsProvider } from './context/SettingsContext'
import { UserDataProvider } from './context/UserDataContext'
import { AuthProvider } from './context/AuthContext'

import { GlobalStyle } from './styles/GlobalStyle'

import 'leaflet/dist/leaflet.css'


// Registrerer Service Worker, som gør det muligt at bruge hjemmesiden offline.
// Den kan blandt andet gemme hjemmesidens filer og udvalgte API-data i cache.
registerSW({ immediate: true })


// createRoot opretter React-applikationen i HTML-elementet med id="root".
// ! fortæller TypeScript, at elementet forventes at eksistere.
createRoot(document.getElementById('root')!).render(

  // StrictMode hjælper med at opdage potentielle problemer i React-koden
  // under udvikling. Det kan blandt andet få visse funktioner til at køre
  // ekstra gange i udviklingsmiljøet.
  <StrictMode>

    {/* SettingsProvider deler brugerens indstillinger globalt. */}
    <SettingsProvider>

      {/* ThemeContextProvider deler hjemmesidens tema, eksempelvis light og dark mode. */}
      <ThemeContextProvider>

        {/* AuthProvider gør brugerens loginstatus tilgængelig globalt. */}
        <AuthProvider>

          {/* UserDataProvider deler brugerrelaterede data med komponenterne. */}
          <UserDataProvider>

            {/* GlobalStyle indeholder hjemmesidens globale CSS-regler. */}
            <GlobalStyle />

            {/* BrowserRouter håndterer navigation og URL-routing i React. */}
            <BrowserRouter>
              <App />
            </BrowserRouter>

          </UserDataProvider>
        </AuthProvider>
      </ThemeContextProvider>
    </SettingsProvider>
  </StrictMode>,
)