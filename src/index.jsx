import React from 'react';
import ReactDOM from 'react-dom';
import Root from './views/Root';
import useGlobalStore from "./store/useGlobalStore";
import Context from "./store/context";
import {AuthProvider} from "./Auth";

const Index = ({children}) => {
    const store = useGlobalStore({subjects:[],assignments:[],done:[]});
    return (
        <Context.Provider value={store}>
            {children}
        </Context.Provider>
    )
};

ReactDOM.render(
  <React.StrictMode>
      <AuthProvider>
        <Index>
            <Root />
        </Index>
      </AuthProvider>
  </React.StrictMode>,
  document.getElementById('root')
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js');
}
