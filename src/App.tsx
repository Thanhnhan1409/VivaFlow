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
import PlaySongItemModal from "./components/song/play-song";
import PlayListPage from "./pages/play-list";
import LibraryPage from "./pages/library";
import ArtistPage from "./pages/artist";
import UserProfile from "./pages/profile";

setupIonicReact();

function App() {
  return (
    // <IonApp>
    //   <IonReactRouter>
    //     <Route
    //       path="/login"
    //       component={Login}
    //     />
    //     <Route
    //       path="/register"
    //       component={Register}
    //     />
    //     <Route
    //       path="/home/artist/:artistId"
    //       // component={ArtistPage}
    //     />
    //     <Route
    //       path="/home/album/:albumId"
    //       // component={AlbumDetail}
    //     />
    //     <Route
    //       path="/song/:songID"
    //       component={PlaySongItemModal}
    //     />
    //     <Route path="/home/search" />
    //     <Route
    //       path="/home"
    //       component={HomePage}
    //     />  
    //   </IonReactRouter>
    // </IonApp>
    <IonApp>
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Redirect exact path="/" to="/home" />
            {/*
            Use the render method to reduce the number of renders your component will have due to a route change.
            
            Use the component prop when your component depends on the RouterComponentProps passed in automatically.
            */}
            <Route path="/home" render={() => <HomePage />} exact={true} />
            <Route path="/login" render={() => <Login />} exact={true} />
            <Route path="/playlist" render={() => <PlayListPage />} exact={true} />
            <Route path="/register" render={() => <Register />} exact={true} />
            <Route path="/library" render={() => <LibraryPage />} exact={true} />
            <Route path="/search" render={() => <HomePage />} exact={true} />
            <Route path="/profile" render={() => <UserProfile />} exact={true} />
            <Route path="/artist/:id" render={() => <ArtistPage />} exact={true} />
          </IonRouterOutlet>
          <div className="absolute bottom-[0px] left-0 w-full bg-black bg-opacity-80">
            <DisplaySong />
          </div>
          <PlaySongItemModal />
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
            
            <IonTabButton className="bg-black bg-opacity-10 py-4" tab="radio" href="/profile">
              <IonIcon icon={radio} />
              <IonLabel>Profile</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactRouter>
    </IonApp>

  )
}

export default App
