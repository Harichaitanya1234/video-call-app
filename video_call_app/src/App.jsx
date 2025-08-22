import './App.css';
import { createBrowserRouter, RouterProvider, useParams } from 'react-router-dom';
import Homepage from './components/Homepage';
import VideoPage from './components/VideoPage';

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Homepage />,
    },
    {
      path: "/room/:id",
      element: <VideoPageWrapper />,   
    }
  ]);

  return <RouterProvider router={router} />;
}

function VideoPageWrapper() {
  const { id } = useParams();
  return <VideoPage key={id} />;
}

export default App;
