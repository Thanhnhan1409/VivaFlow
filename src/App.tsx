import { IonApp, IonIcon, IonLabel, IonRouterOutlet, IonTabBar, IonTabButton, IonTabs, setupIonicReact } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Redirect, Route } from "react-router";

/* Core Ionic framework styles */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import 'swiper/swiper-bundle.css';
import '@ionic/react/css/ionic-swiper.css';
import HomePage from './pages/home';
import Login from './pages/auth/login/Login';
import Register from './pages/auth/register';

import "./themes/common.css";
import { library, playCircle, radio, search } from "ionicons/icons";
import DisplaySong from "./components/song/display-song";
import PlayListPage from "./pages/play-list";
import LibraryPage from "./pages/library";
import ArtistPage from "./pages/artist";
import UserProfile from "./pages/profile";
import LoadingScreen from "./components/loading/LoadingScreen";
import { useLoadingCommonStore } from "./store/loading.store";
import PickArtistsPage from "./pages/pick-artist";
import { useAuthStore } from "./store/auth.store";
import { useEffect } from "react";

setupIonicReact();

function App() {
  const { isLoading } = useLoadingCommonStore();
  const {signedIn} = useAuthStore();
  useEffect(() => {
    document.getElementById('modalSong')?.style.setProperty('visibility', 'hidden');
  }, [])
  return (
    <IonApp>
      <IonReactRouter>
        <Route path="/login" render={() => <Login />} exact={true} />
        <Route path="/register" render={() => <Register />} exact={true} />
        <Route path="/pick-artists" render={() => <PickArtistsPage />} exact={true} />
        <IonTabs>
          <IonRouterOutlet>
            <Redirect exact path="/" to="/home" />
            <Route path="/home" render={() => <HomePage />} exact={true} />
            <Route path="/playlist/:id" render={() => <PlayListPage />} exact={true} />
            <Route path="/library" render={() => <LibraryPage />} exact={true} />
            <Route path="/search" render={() => <HomePage />} exact={true} />
            <Route path="/profile" render={() => <UserProfile />} exact={true} />
            <Route path="/artist/:id" render={() => <ArtistPage />} exact={true} />
          </IonRouterOutlet>
          <div className="absolute bottom-[0px] left-0 w-full bg-black bg-opacity-80">
            <DisplaySong />
          </div>
          <IonTabBar className="bg-black h-[70px]" slot="bottom">
            <IonTabButton className="bg-black bg-opacity-10 py-4" tab="home" href="/home">
              <IonIcon icon={playCircle} />
              <IonLabel>Listen now</IonLabel>
            </IonTabButton>

            <IonTabButton className="bg-black bg-opacity-10 py-4" tab="library" href="/library">
              <IonIcon icon={library} />
              <IonLabel>Library</IonLabel>
            </IonTabButton>

            <IonTabButton className="bg-black bg-opacity-10 py-4" tab="search" href="/artist/1">
              <IonIcon icon={search} />
              <IonLabel>Search</IonLabel>
            </IonTabButton>
            
            { signedIn() && <IonTabButton className="bg-black bg-opacity-10 py-4" tab="radio" href="/profile">
              <IonIcon icon={radio} />
              <IonLabel>Profile</IonLabel>
            </IonTabButton>}
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
      {
        isLoading && <LoadingScreen />
      }
    </IonApp>

  )
}

export default App
