// Importerer Route og Routes fra React Router.
// Routes samler alle vores routes (sider), mens Route definerer hver enkelt rute.
import { Route, Routes } from 'react-router-dom'

// Importerer Layout, som fungerer som hjemmesidens overordnede layout.
// Det kan eksempelvis indeholde navigation, header og footer.
import { Layout } from './components/layout/Layout'

// Importerer de forskellige sider, som brugeren kan navigere mellem.
import { Home } from './pages/Home'
import { Timeline } from './pages/Timeline'
import { MapPage } from './pages/MapPage'
import { EventDetail } from './pages/EventDetail'
import { PersonDetail } from './pages/PersonDetail'
import { CountryDetail } from './pages/CountryDetail'
import { Search } from './pages/Search'
import { Compare } from './pages/Compare'
import { Quiz } from './pages/Quiz'
import { Collections } from './pages/Collections'
import { Favorites } from './pages/Favorites'
import { Login } from './pages/Login'
import { Privacy } from './pages/Privacy'
import { NotFound } from './pages/NotFound'

// App er hovedkomponenten, som definerer hjemmesidens routingstruktur.
// Det er her, vi bestemmer, hvilken side der skal vises ud fra URL'en.
function App() {
  return (

    // Routes fungerer som en samlet beholder for alle hjemmesidens routes.
    // React Router undersøger URL'en og finder den route, der matcher.
    <Routes>

      {/* Nested routing:
          Layout fungerer som en overordnet route for alle siderne nedenunder.
          Det betyder, at siderne deler det samme overordnede layout,
          eksempelvis navigation og footer.

          Layout indeholder typisk en Outlet-komponent,
          som viser den side, der matcher den aktuelle URL.
      */}
      <Route element={<Layout />}>

        {/* Index route:
            Viser Home som standard, når brugeren besøger hjemmesidens rod (/).
        */}
        <Route index element={<Home />} />

        {/* Almindelige routes:
            path angiver URL'en, og element angiver den komponent,
            som skal vises, når URL'en matcher.
        */}
        <Route path="tidslinje" element={<Timeline />} />
        <Route path="kort" element={<MapPage />} />

        {/* Dynamic routes:
            :lang og :title er dynamiske URL-parametre.
            Det betyder, at værdierne kan ændre sig afhængigt af det indhold,
            brugeren vælger.

            Eksempel: /begivenhed/da/den-franske-revolution
        */}
        <Route path="begivenhed/:lang/:title" element={<EventDetail />} />

        {/* Dynamisk route til individuelle personprofiler. */}
        <Route path="person/:lang/:title" element={<PersonDetail />} />

        {/* Dynamisk route til individuelle lande.
            :name gør det muligt at vise forskellige lande
            ud fra landets navn i URL'en.
        */}
        <Route path="land/:name" element={<CountryDetail />} />

        {/* Routes til hjemmesidens øvrige funktioner. */}
        <Route path="soeg" element={<Search />} />
        <Route path="sammenlign" element={<Compare />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="samlinger" element={<Collections />} />
        <Route path="favoritter" element={<Favorites />} />
        <Route path="login" element={<Login />} />
        <Route path="privatliv" element={<Privacy />} />

        {/* Wildcard route:
            * matcher alle URL'er, som ikke matcher nogen af de andre routes.
            Det bruges til at vise en 404-side, hvis brugeren besøger en ukendt URL.
        */}
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  )
}

// Eksporterer App, så hovedkomponenten kan importeres og bruges andre steder,
// eksempelvis i main.tsx.
export default App