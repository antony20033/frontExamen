import { createBrowserRouter } from "react-router-dom"
import LayoutPublico from "../layout/LayoutPublico"
import { ParticipantesProvider } from "../context/ParticipantesProvider"
import Home from "./Home"
import Participantes from "./Participantes"
import Registro from "./Registro"
import Gafete from "./Gafete"
import NotFound from "./NotFound"

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <ParticipantesProvider>
        <LayoutPublico />
      </ParticipantesProvider>
    ),
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/participantes",
        element: <Participantes />,
      },
      {
        path: "/registro",
        element: <Registro />,
      },
      {
        path: "/gafete/:id",
        element: <Gafete />,
      },
    ],
  },
])