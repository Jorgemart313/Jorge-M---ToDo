import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "@/shared/layouts/AppLayout";
import { InicioPage } from "@/tareas/pages/inicio/InicioPage";
import { DetallePage } from "@/tareas/pages/detalle/DetallePage";
import { EditarPage } from "@/tareas/pages/editar/EditarPage";
import { UsuariosPage } from "@/usuarios/pages/UsuariosPage";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <InicioPage />,
      },
      {
        path: "usuarios",
        element: <UsuariosPage />,
      },
      {
        path: "tareas/:id",
        element: <DetallePage />,
      },
      {
        path: "tareas/:id/editar",
        element: <EditarPage />,
      },
      {
        path: "*",
        element: <p>Pagina no Encontrada</p>,
      },
    ],
  },
]);
