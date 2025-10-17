import routes from "./app.routes";

const container = document.querySelector("#app");
if (!container) throw new Error("N tem container");

const render = (path: string) => {
  const search = new URLSearchParams(path);
  console.log(search.keys().next().value);
  const pageToRender = routes.find((r) => {
    const term = r.path.toString().trim();
    return search.keys().next().value === term;
  });

  console.log(pageToRender);

  container.innerHTML =
    pageToRender?.page ||
    '<h1> Não Encontrado <a href="/">Vá pra casa</a> :( </h1>';
};

window.addEventListener("click", (e) => {
  e.preventDefault();
  const link = (e.target as HTMLElement).closest("a");
  if (link) {
    history.pushState({}, "", link.href);
    console.log(e);
    render(link.pathname);
  }
});

render(window.location.pathname);
