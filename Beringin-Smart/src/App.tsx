import React from 'react';

import './theme/variables.css';

import { Navigate, Route } from 'react-router-dom';

import {
  IonApp,
  IonRouterOutlet,
  setupIonicReact,
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';

import Login from './pages/Login';
import Home from './pages/Home';
import Detail from './pages/detail';

import { LaporanProvider } from './context/LaporanContext';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

setupIonicReact();

const App: React.FC = () => (
  <LaporanProvider>
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/home"
            element={
              localStorage.getItem('token') ? (
                <Home />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/detail/:id"
            element={
              localStorage.getItem('token') ? (
                <Detail />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  </LaporanProvider>
);

export default App;