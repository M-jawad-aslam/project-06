import React, { StrictMode } from 'react';
import { RoutherProvider , createBrowserRouter} from 'react-dom/client';
import App from './App.jsx';
import CreatePost from './components/CreatePost.jsx';
import ReactDOM from 'react-dom/client';

const router = createBrowserRouter([{ path: '/',element: <App/>,},
  {path: '/create-post',element: <CreatePost/>,},
]);



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <RoutherProvider router={router} />
  </React.StrictMode>
);
