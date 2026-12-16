// Changez VERSION puis republiez pour voir la modification en ligne (étape finale du TP)
const VERSION = "1.0";

const STEPS = [
  ["Préparer le projet", "HTML/CSS/JS ou React + Vite"],
  ["Tester localement", "Ouvrir index.html ou npm run dev"],
  ["Créer le repository GitHub", "New repository, sans README"],
  ["Initialiser Git", "git init"],
  ["Ajouter et commit", "git add . puis git commit"],
  ["Envoyer avec git push", "git push -u origin main"],
  ["Créer un compte Vercel", "Continue with GitHub"],
  ["Connecter Vercel à GitHub", "Autoriser l'accès au repository"],
  ["Importer le repository", "Add New → Project → Import"],
  ["Configurer le build", "Framework: Other, pas de build"],
  ["Lancer le déploiement", "Bouton Deploy, lire les logs"],
  ["Récupérer l'URL publique", "monsite.vercel.app"],
  ["Tester le site en ligne", "Téléphone, console, liens"],
];
const KEY = "eniac-deploy-steps";

const list = document.getElementById("steps");
const fill = document.getElementById("bar-fill");
const text = document.getElementById("progress-text");

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function save(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
}
let done = load();

function render() {
  list.innerHTML = "";
  STEPS.forEach(([title, hint], i) => {
    const li = document.createElement("li");
    if (done.includes(i)) li.classList.add("done");
    li.innerHTML = `<input type="checkbox" ${done.includes(i) ? "checked" : ""}>
      <span class="num">${i + 1}</span>
      <span class="label">${title}<small>${hint}</small></span>`;
    li.addEventListener("click", () => {
      done = done.includes(i) ? done.filter(n => n !== i) : [...done, i];
      save(done);
      render();
    });
    list.appendChild(li);
  });
  const pct = Math.round((done.length / STEPS.length) * 100);
  fill.style.width = pct + "%";
  text.textContent = `${done.length} / ${STEPS.length} étapes (${pct} %)`;
}

document.getElementById("reset").addEventListener("click", () => { done = []; save(done); render(); });
document.getElementById("theme").addEventListener("click", () => document.body.classList.toggle("dark"));
document.getElementById("host").textContent = location.hostname || "localhost (fichier local)";
document.getElementById("version").textContent = VERSION;
render();
