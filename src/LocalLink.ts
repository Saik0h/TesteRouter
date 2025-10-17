export const LocalLink = ({texto, praonde}: {texto: string, praonde: string}) => {
  return `<a class="router" href="${praonde}">${texto}</a>`;
};
