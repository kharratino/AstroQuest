// Version locale générée à partir des modules ES. Ne pas modifier directement.
(() => {

// storage.js
function read(key, fallback) { try {
    return localStorage.getItem(key) ?? fallback;
}
catch {
    return fallback;
} }
function write(key, value) { try {
    localStorage.setItem(key, value);
}
catch { /* storage unavailable */ } }


// theme.js
function initTheme() { const button = document.querySelector('#theme'); let theme = read('astro-theme', 'dark'); function apply() { document.documentElement.dataset.theme = theme; button.textContent = theme === 'dark' ? 'Mode clair' : 'Mode sombre'; button.setAttribute('aria-pressed', String(theme === 'light')); } apply(); button.hidden = false; button.addEventListener('click', () => { theme = theme === 'dark' ? 'light' : 'dark'; write('astro-theme', theme); apply(); }); }


// menu.js
function initMenu() { const button = document.querySelector('#menu'), nav = document.querySelector('#nav'), mobile = matchMedia('(max-width:67.99rem)'); function reset() { button.hidden = !mobile.matches; nav.hidden = mobile.matches; button.setAttribute('aria-expanded', 'false'); } reset(); mobile.addEventListener('change', reset); button.addEventListener('click', () => { nav.hidden = !nav.hidden; button.setAttribute('aria-expanded', String(!nav.hidden)); }); document.addEventListener('keydown', e => { if (e.key === 'Escape' && mobile.matches && !nav.hidden) {
    nav.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.focus();
} }); }


// planets.js
function initPlanets() { const filters = document.querySelector('#filters'); if (!filters)
    return; const search = document.querySelector('#search'), category = document.querySelector('#category'), cards = [...document.querySelectorAll('#planet-list article')]; const norm = s => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase(); function update() { let count = 0; for (const card of cards) {
    card.hidden = !(norm(card.dataset.name).includes(norm(search.value.trim())) && (!category.value || card.dataset.category === category.value));
    if (!card.hidden)
        count++;
} document.querySelector('#results').textContent = `${count} monde(s) trouvé(s).`; } filters.hidden = false; search.addEventListener('input', update); category.addEventListener('change', update); update(); }


// questions.js
const questions = [
    [
        "Quelle est la plus grande planète du système solaire ?",
        [
            "Mars",
            "Jupiter",
            "Saturne"
        ],
        1
    ],
    [
        "Quelle est la planète rouge ?",
        [
            "Vénus",
            "Mars",
            "Neptune"
        ],
        1
    ],
    [
        "Combien de planètes compte le système solaire ?",
        [
            "7",
            "8",
            "9"
        ],
        1
    ],
    [
        "Quelle planète est la plus proche du Soleil ?",
        [
            "Mercure",
            "Terre",
            "Uranus"
        ],
        0
    ],
    [
        "Quelle planète est célèbre pour ses anneaux ?",
        [
            "Saturne",
            "Mars",
            "Mercure"
        ],
        0
    ],
    [
        "Quelle planète est la plus éloignée du Soleil ?",
        [
            "Neptune",
            "Uranus",
            "Jupiter"
        ],
        0
    ],
    [
        "Quelle planète possède un axe très incliné ?",
        [
            "Mars",
            "Uranus",
            "Mercure"
        ],
        1
    ],
    [
        "Quelle est la catégorie de Pluton ?",
        [
            "Étoile",
            "Planète naine",
            "Géante gazeuse"
        ],
        1
    ],
    [
        "Où se trouve Cérès ?",
        [
            "Ceinture d’astéroïdes",
            "Sur Mars",
            "Hors de la galaxie"
        ],
        0
    ],
    [
        "Qu’est-ce qu’une exoplanète ?",
        [
            "Une planète hors du système solaire",
            "Une étoile",
            "Une comète"
        ],
        0
    ],
    [
        "Autour de quelle étoile tourne Proxima Centauri b ?",
        [
            "Soleil",
            "Proxima du Centaure",
            "Sirius"
        ],
        1
    ],
    [
        "Quelle planète naine a une forme allongée ?",
        [
            "Hauméa",
            "Cérès",
            "Pluton"
        ],
        0
    ],
    [
        "Quelle est la troisième planète depuis le Soleil ?",
        [
            "Mars",
            "Terre",
            "Vénus"
        ],
        1
    ],
    [
        "Quelle planète est une géante de glace ?",
        [
            "Mercure",
            "Vénus",
            "Neptune"
        ],
        2
    ],
    [
        "Quelle planète possède la Grande Tache rouge ?",
        [
            "Jupiter",
            "Saturne",
            "Mars"
        ],
        0
    ],
    [
        "Quelle planète naine met environ 305 ans à orbiter ?",
        [
            "Cérès",
            "Makémaké",
            "Terre"
        ],
        1
    ],
    [
        "Quelle exoplanète est une géante gazeuse ?",
        [
            "51 Pegasi b",
            "TRAPPIST-1 e",
            "Proxima Centauri b"
        ],
        0
    ],
    [
        "Quelle planète a une atmosphère responsable d’un fort effet de serre ?",
        [
            "Mercure",
            "Vénus",
            "Mars"
        ],
        1
    ],
    [
        "Quelle planète fait le tour du Soleil en environ 88 jours ?",
        [
            "Neptune",
            "Mercure",
            "Terre"
        ],
        1
    ],
    [
        "Combien de planètes naines sont reconnues par l’UAI selon la NASA ?",
        [
            "3",
            "5",
            "8"
        ],
        1
    ],
    [
        "Quelle galaxie contient le Soleil ?",
        [
            "Andromède",
            "Voie lactée",
            "M51"
        ],
        1
    ],
    [
        "Quel est le nom de M31 ?",
        [
            "Triangle",
            "Sombrero",
            "Andromède"
        ],
        2
    ],
    [
        "Quel est le nom de M51 ?",
        [
            "Triangle",
            "Voie lactée",
            "Tourbillon"
        ],
        2
    ],
    [
        "Quelle galaxie appartient au Groupe local ?",
        [
            "M51",
            "M33",
            "M104"
        ],
        1
    ],
    [
        "Quel objet masque le Soleil lors d’une éclipse solaire ?",
        [
            "La Lune",
            "Mars",
            "Jupiter"
        ],
        0
    ],
    [
        "Quelle ombre traverse la Lune lors d’une éclipse lunaire ?",
        [
            "Celle de Vénus",
            "Celle de la Terre",
            "Celle du Soleil"
        ],
        1
    ],
    [
        "Comment nomme-t-on une explosion stellaire très lumineuse ?",
        [
            "Exoplanète",
            "Supernova",
            "Astéroïde"
        ],
        1
    ],
    [
        "La lumière peut-elle sortir de l’intérieur de l’horizon d’un trou noir ?",
        [
            "Non",
            "Toujours",
            "Seulement le jour"
        ],
        0
    ],
    [
        "Quel phénomène produit des traînées lumineuses dans l’atmosphère ?",
        [
            "Galaxies",
            "Éclipses lunaires",
            "Météores"
        ],
        2
    ],
    [
        "Quelle exoplanète tourne autour de deux étoiles ?",
        [
            "Terre",
            "Kepler-16 b",
            "Cérès"
        ],
        1
    ],
    [
        "Une zone habitable prouve-t-elle la présence de vie ?",
        [
            "Non",
            "Oui",
            "Toujours"
        ],
        0
    ],
    [
        "Combien de planètes comporte le système TRAPPIST-1 ?",
        [
            "15",
            "2",
            "7"
        ],
        2
    ],
    [
        "Quel objet est une galaxie ?",
        [
            "Mercure",
            "Pluton",
            "M104"
        ],
        2
    ],
    [
        "Quelle force favorise l’effondrement d’un nuage de gaz ?",
        [
            "Frottement",
            "Gravité",
            "Son"
        ],
        1
    ],
    [
        "Quel monde est une exoplanète ?",
        [
            "Kepler-22 b",
            "Neptune",
            "Hauméa"
        ],
        0
    ],
    [
        "Quel objet est une planète naine ?",
        [
            "Éris",
            "Jupiter",
            "M31"
        ],
        0
    ],
    [
        "Le Soleil est-il une étoile ?",
        [
            "Une galaxie",
            "Oui",
            "Non"
        ],
        1
    ],
    [
        "Que contient une galaxie ?",
        [
            "Uniquement une planète",
            "Des étoiles",
            "Uniquement de l’eau"
        ],
        1
    ],
    [
        "Quelle planète appartient au système solaire ?",
        [
            "Saturne",
            "Kepler-7 b",
            "M33"
        ],
        0
    ],
    [
        "Quel monde a une période orbitale proche de 8,7 jours ?",
        [
            "Neptune",
            "Terre",
            "Kepler-1649 b"
        ],
        2
    ]
];


// quiz.js
function initQuiz() { const quiz = document.querySelector('#quiz'); if (!quiz)
    return; const q = document.querySelector('#question'), answers = document.querySelector('#answers'), next = document.querySelector('#next'), feedback = document.querySelector('#feedback'), progress = document.querySelector('#progress'), label = document.querySelector('#progress-text'), best = document.querySelector('#best'); let i = 0, score = 0, done = false; function showBest() { best.textContent = `Meilleur score : ${read('astro-best-v3', '0')} / ${questions.length}`; } function render() { done = false; next.textContent = 'Suivant'; next.disabled = true; feedback.textContent = ''; answers.replaceChildren(); label.textContent = `Question ${i + 1} / ${questions.length}`; progress.value = i; q.textContent = questions[i][0]; questions[i][1].forEach((answer, j) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'button'; b.textContent = answer; b.addEventListener('click', () => { const correct = questions[i][2]; if (j === correct)
    score++; for (const [k, el] of [...answers.children].entries()) {
    el.disabled = true;
    if (k === correct)
        el.classList.add('correct');
} feedback.textContent = j === correct ? 'Bonne réponse !' : `La bonne réponse est ${questions[i][1][correct]}.`; progress.value = i + 1; next.disabled = false; next.focus(); }); answers.append(b); }); } next.addEventListener('click', () => { if (done) {
    i = 0;
    score = 0;
    render();
    q.focus();
    return;
} i++; if (i < questions.length) {
    render();
    q.focus();
    return;
} done = true; answers.replaceChildren(); label.textContent = 'Mission terminée'; q.textContent = `Ton score : ${score} / ${questions.length}`; feedback.textContent = 'Quiz terminé.'; write('astro-best-v3', Math.max(score, Number(read('astro-best-v3', '0')) || 0)); showBest(); next.textContent = 'Recommencer'; q.focus(); }); progress.max = questions.length; quiz.hidden = false; document.querySelector('#correction').open = false; render(); showBest(); }


// calculator.js
// Rapports terrestres : NASA Planetary Fact Sheet (ratio to Earth).
const planets = {
    'Mercure': [0.378, 0.241],
    'Vénus': [0.907, 0.615],
    'Terre': [1, 1],
    'Mars': [0.377, 1.88],
    'Jupiter': [2.36, 11.9],
    'Saturne': [0.916, 29.4],
    'Uranus': [0.889, 83.7],
    'Neptune': [1.12, 163.7]
};

function initCalculator() {
    const form = document.querySelector('#calculator');
    if (!form) return;

    const result = document.querySelector('#calc-result');
    const format = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
    document.querySelector('#calculate').disabled = false;

    form.addEventListener('submit', event => {
        event.preventDefault();
        const mass = Number(form.elements.mass.value);
        const age = Number(form.elements.age.value);
        const name = form.elements.destination.value;
        const [gravity, period] = planets[name];
        const weight = mass * 9.8 * gravity;
        const equivalent = mass * gravity;
        const localAge = age / period;

        result.replaceChildren();
        const title = document.createElement('h3');
        title.textContent = `Tes résultats sur ${name}`;
        result.append(title);
        const list = document.createElement('dl');
        list.className = 'facts';
        const values = [
            ['Masse (inchangée)', `${format.format(mass)} kg`],
            ['Poids', `${format.format(weight)} N`],
            ['Équivalent sur balance terrestre', `${format.format(equivalent)} kg`],
            ['Âge en années locales', format.format(localAge)]
        ];
        for (const [label, value] of values) {
            const item = document.createElement('div');
            const term = document.createElement('dt');
            const definition = document.createElement('dd');
            term.textContent = label;
            definition.textContent = value;
            item.append(term, definition);
            list.append(item);
        }
        result.append(list);
    });
}


// main.js
initTheme();
initMenu();
initPlanets();
initQuiz();
initCalculator();

})();
