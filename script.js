const noticias = [
  {
    titulo: "Brasil X República Dominicana",
    texto: "Brasil vai enfrentar a República Dominicana pelas oitavas de final do Mundial de Vôlei.",
    img: "https://s2-ge.glbimg.com/-IA4OGyy47kr28ZwbUHJw3TDoKQ=/0x0:1280x853/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_bc8228b6673f488aa253bbcb03c80ec5/internal_photos/bs/2025/z/i/Xe3pshQSmDBEfOdhlj5A/braxfra3.jpg",
    alt: "Vôlei"
  },
  {
    titulo: "Brasil x EUA na semifinal da Copa América de Basquete",
    texto: "Depois de passar pela República Dominicana, o Brasil joga a semifinal Copa América masculina de basquete neste sábado.",
    img: "https://tse4.mm.bing.net/th/id/OIP.f56pDChbAFLGUIdF9ciQmQHaEG?rs=1&pid=ImgDetMain&o=7&rm=3",
    alt: "Basquete"
  },
  {
    titulo: "Momentos históricos do futebol em que a torcida virou protagonista",
    texto: "No futebol, não é apenas a bola que decide o jogo. Fora das quatro linhas, a torcida também é capaz de escrever capítulos decisivos na história dos clubes.",
    img: "https://www.opovo.com.br/_midias/jpg/2025/01/02/820x460/1_calendario_futebol_2025-32172181.jpg",
    alt: "Futebol"
  },
  {
    titulo: "4ª etapa do Acreano de Tênis de Mesa será disputada neste fim de semana",
    texto: "Programação do evento é divulgada pela Federação de Tênis de Mesa do Estado do Acre. Competição terá jogos neste sábado e domingo, no Ginásio da AABB, em Rio Branco.",
    img: "https://sp-ao.shortpixel.ai/client/to_webp,q_glossy,ret_img,w_2560,h_1707/https://usinger-tsg.de/wp-content/uploads/2021/12/AdobeStock_247093744-scaled.jpeg",
    alt: "Tênis de mesa"
  },
  {
    titulo: "Ao som de “Evidências”, Brasil é prata no Mundial de Ginástica Rítmica",
    texto: "Meninas também conquistaram medalha na prova geral.",
    img: "https://www.bnews.com.br/media/_versions/junho_2024/ginastica_widelg.jpg",
    alt: "Ginástica"
  }
];

let index = 0;
const noticiaContainer = document.getElementById("noticia-principal");
const prevBtn = document.getElementById("prevNoticia");
const nextBtn = document.getElementById("nextNoticia");

function renderNoticia(i) {
  noticiaContainer.innerHTML = `
    <div class="noticia-conteudo">
      <img src="${noticias[i].img}" alt="${noticias[i].alt}" class="noticia-img" />
      <h2>${noticias[i].titulo}</h2>
      <p>${noticias[i].texto}</p>
    </div>
  `;
}

// render inicial
renderNoticia(index);

// eventos
nextBtn.addEventListener("click", () => {
  index = (index + 1) % noticias.length;
  renderNoticia(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + noticias.length) % noticias.length;
  renderNoticia(index);
});

// FORMULÁRIO DE COMENTÁRIOS
const form = document.getElementById("comentario-form");
const lista = document.getElementById("comentarios-lista");

if (form && lista) {
  form.addEventListener("submit", function(event) {
    event.preventDefault(); // impede recarregar a página

    const nome = document.getElementById("nome").value;
    const comentarioTexto = document.getElementById("comentario").value;

    // Cria o elemento de comentário
    const novoComentario = document.createElement("div");
    novoComentario.classList.add("comentario");
    novoComentario.innerHTML = `
      <p>"${comentarioTexto}"</p>
      <span>- ${nome}</span>
    `;

    // Adiciona ao container
    lista.appendChild(novoComentario);

    // Limpa o formulário
    form.reset();
  });
}