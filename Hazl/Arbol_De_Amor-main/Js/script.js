function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function showDedicationText() {
  let text = getURLParam('text');

  if (!text) {
    text = `Para el amor de mi vida, Hazel (feliz 1 mes y navidad año nuevo) <3:

Un dia de octubre me la pasaba en tiktok y en mi soledad estaba buscando algo de compañia ,  da la casualidad que topo con harumi y en una de esas encuentro a una linda y hermosa muchacha con linda linda voz... , al parecer disfrutaba de la misma musica que yo junto que jugaba los mismos videojuegos y me papeaba e bodrio stars , poco a poco fui conociendola y me senti atraido por la energia que esa muchacha daba , sin saberlo , me tope con una de las mejores y hermosas personas que el universo me haya dado (no encerio por ti deje casi todos mis vicios y trate de ser mejor persona), dios mio hazel encerio , no tienes una idea inmensa de lo que siento cada dia contigo aunque no lo parezca te amo pinche vieja hermosa , te adoro , casi casi que eres la primera en todo por que la mas guapa , la que me aplaca , la que me hace de todo lit , hasta a mis familiares mujeres les caes bien , a lo que quiero decirte es que te amo , te eligiria mas de mil veces sobre todo en el mundo , me haces feliz y sonreir siempre contigo no sobre pienso, me pones en mi lugar , dios mio mujer , eres una chingoneria que me toco , gane la loteria inmensa contigo , TE RE AMO y con esto te dedico la cancion de fondo <3 "Se que para ti tengo un Lugar,
Que solo me vez como un amigo
Pero tu sabes bien lo que provocas
Cuando te miro
Se que tu no eres la culpable
Que solo un amor se abre el camino
Y odio comportarme como un niño
Cuando te miro
Eres de mi vida un motivo...una razón
No sabes que daría por besarte
Eres el poema que en el cielo se escribió
Ángel de mi vida
Quiero amarte....
.
.
.
.
.
."`;
  } else {
    text = decodeURIComponent(text).replace(/\\n/g, '\n');
  }

  const container = document.getElementById('dedication-text');
  container.classList.add('typing');

  let i = 0;
  const textNode = document.createTextNode('');
  container.prepend(textNode);

  function type() {
    if (i <= text.length) {
      textNode.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 1] === '\n' ? 350 : 45);
    } else {
      setTimeout(showSignature, 600);
    }
  }

  type();
}

function showSignature() {
  const signature = document.getElementById('signature');
  const firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : "Con amor, René";
  signature.classList.add('visible');
}

function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;

  function spawn() {
    const el = document.createElement('div');
    el.className = 'floating-petal';
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    container.appendChild(el);

    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;

    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform = `translate(${drift}px, -110vh)`;
      el.style.opacity = 0.2;
    }, 30);

    setTimeout(() => el.remove(), duration + 2000);

    setTimeout(spawn, count++ < 32 ? 500 : 1200);
  }

  spawn();
}

function showCountdown() {
  const container = document.getElementById('countdown');
  const startDate = new Date('2025-10-03T00:00:00');

  function update() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    container.innerHTML = `Llevamos juntos <b>${days}</b> días`;
    container.classList.add('visible');
  }

  update();
  setInterval(update, 1000 * 60);
}

function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  audio.volume = 0.7;
  audio.loop = true;

  const start = () => {
    audio.play().catch(() => {});
    document.removeEventListener('click', start);
    document.removeEventListener('touchstart', start);
  };

  document.addEventListener('click', start);
  document.addEventListener('touchstart', start);
}

window.addEventListener('DOMContentLoaded', () => {
  showDedicationText();
  startFloatingObjects();
  showCountdown();
  playBackgroundMusic();
});
