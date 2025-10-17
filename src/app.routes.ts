import { LocalLink } from "./LocalLink";

type Route = { path: string; page: string };
const routes: Route[] = [
  { path: "/", page: `<h1> Olá Mundo </h1> ${LocalLink({texto: "Ver Pagina", praonde: "/page"})}` },
  { path: "/page", page: "<h1> Olá Page Mundo</h1>" + LocalLink({texto: "Voltar pra casa", praonde: '/'}) },
];

export default routes;
