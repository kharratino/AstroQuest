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

export function initCalculator() {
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
