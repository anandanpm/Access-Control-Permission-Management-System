import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store';
import App from './App';
import './index.css';

import { NotificationProvider } from './context/NotificationContext';
import Notification from './components/Common/Notification';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Provider store={store}>
            <NotificationProvider>
                <BrowserRouter>
                    <Notification />
                    <App />
                </BrowserRouter>
            </NotificationProvider>
        </Provider>
    </React.StrictMode>
);
