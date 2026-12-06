import styled from 'styled-components'
import { Outlet } from 'react-router-dom'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { CookieBanner } from '../common/CookieBanner'
import { useT } from '../../hooks/useT'

// Opretter et main-element, som fungerer som beholder for hjemmesidens hovedindhold.
const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(6)};
  padding-bottom: ${({ theme }) => theme.spacing(16)};
`

// Layout er hjemmesidens overordnede komponent.
// Den samler de elementer, som skal være tilgængelige på tværs af hjemmesidens sider.
export function Layout() {

  // Kalder vores custom hook useT, som håndterer oversættelser.
  // t bruges til at hente tekst ud fra den aktuelle sprogindstilling.
  const t = useT()

  return (
    // Fragment grupperer flere komponenter uden at oprette et ekstra HTML-element i DOM'en.
    <>
      {/* Skip link:
          Giver brugere, der navigerer med tastatur, mulighed for at springe
          direkte til hovedindholdet i stedet for at skulle gennem navigationen.
          href="#indhold" henviser til main-elementets id="indhold".
          Teksten hentes gennem vores oversættelsesfunktion t().
      */}
      <a href="#indhold" className="skip-link">
        {t('skip_to_content')}
      </a>

      {/* Importerer og viser navigationen, som er fælles for hjemmesidens sider. */}
      <Nav />

      {/* Main fungerer som beholder for det primære sideindhold.
          Outlet fra React Router viser den underside, der matcher den aktuelle URL.
          På den måde kan alle undersider bruge det samme Layout.
      */}
      <Main id="indhold">
        <Outlet />
      </Main>

      {/* Viser hjemmesidens fælles footer. */}
      <Footer />

      {/* Viser cookie-banneret, som håndterer information og valg om cookies. */}
      <CookieBanner />
    </>
  )
}