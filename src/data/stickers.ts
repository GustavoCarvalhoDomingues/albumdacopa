export interface Sticker {
  id: number;
  name: string;
  team: string;
  image: string;
  collected: boolean;
}

export const stickersData: Sticker[] = [
  { id: 1, name: "Neymar Jr", team: "Brasil", image: "https://conteudo.imguol.com.br/c/esporte/2014/06/15/neymar-aparece-para-treinar-com-o-cabelo-diferente-ele-cortou-ao-estilo-moicano-e-ainda-pintou-de-loiro-1402844818486_1920x1080.jpg", collected: false },
  { id: 2, name: "Lionel Messi", team: "Argentina", image: "https://th.bing.com/th/id/R.8bc941cc7a3f880302974086c5e9a8f4?rik=ec%2fDj%2bgGwLBJeg&pid=ImgRaw&r=0", collected: false },
  { id: 3, name: "Kylian Mbappé", team: "França", image: "https://tse4.mm.bing.net/th/id/OIP.6UeTVeWxzBE0WgrpLbOPQQHaEo?w=1920&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3", collected: false },
  { id: 4, name: "Cristiano Ronaldo", team: "Portugal", image: "https://www.magazine-hd.com/apps/wp/wp-content/uploads/2026/04/cristiano-ronaldo.webp", collected: false },
  { id: 5, name: "Vinícius Júnior", team: "Brasil", image: "https://tse1.mm.bing.net/th/id/OIP.uyOa8sIDpDR3aJ8DqB27iAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", collected: false },
];
