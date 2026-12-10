export function initPlanets() { const filters = document.querySelector('#filters'); if (!filters)
    return; const search = document.querySelector('#search'), category = document.querySelector('#category'), cards = [...document.querySelectorAll('#planet-list article')]; const norm = s => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase(); function update() { let count = 0; for (const card of cards) {
    card.hidden = !(norm(card.dataset.name).includes(norm(search.value.trim())) && (!category.value || card.dataset.category === category.value));
    if (!card.hidden)
        count++;
} document.querySelector('#results').textContent = `${count} monde(s) trouvé(s).`; } filters.hidden = false; search.addEventListener('input', update); category.addEventListener('change', update); update(); }
