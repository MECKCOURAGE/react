import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Error from "./pages/Error";
import HomePage from "./pages/HomePage";
import Root from "./pages/Root";
import Events, {loader as eventLoader} from "./pages/Events";
import EventDetail,{loader as eventDetailLoader, action as deleteEvent} from "./pages/EventDetail";
import NewEvent from "./pages/NewEvent";
import EventEdit from "./pages/Edit";
import EventsRoot from "./pages/EventsRoot";
import { action as manipulateEventAction } from "./components/EventForm";
import NewsletterPage, { action as newsletterAction } from './pages/NewsletterPage';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <Error />,
    children: [
      { path: '', element: <HomePage /> },
      {
        path: 'events', element: <EventsRoot />,
        children: [

          {
            path: '', element: <Events />, loader: eventLoader
          },
         
          {path: ':eventId', id: 'event-detail' ,loader: eventDetailLoader, action: deleteEvent, children: [
            { path: '', element: <EventDetail /> },
            { path: 'edit', element: <EventEdit />, action: manipulateEventAction }

          ]},
          { path: 'new', element: <NewEvent />, action: manipulateEventAction},

          
        ]
      },
      {
        path: 'newsletter',
        element: <NewsletterPage />,
        action: newsletterAction,
      },
    ]
  }
])
function App() {
  return <RouterProvider router={router} />;
}

export default App;
