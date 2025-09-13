document.getElementById("search-button").addEventListener("click", RPGsearch);

async function RPGsearch() {
    const searchValue = document.getElementById("search-input").value.trim();
    if (!searchValue) return;

    try {
        const res = await fetch(`https://rpg-creature-api.freecodecamp.rocks/api/creature/${searchValue}`);

        if (!res.ok) throw new Error("Creature not found");

        const details = await res.json();

        document.getElementById("creature-name").textContent = details.name.toUpperCase();
        document.getElementById("creature-id").textContent = `#${details.id}`;
        document.getElementById("weight").textContent = `Weight: ${details.weight}`;
        document.getElementById("height").textContent = `Height: ${details.height}`;

        details.stats.forEach(stat => {
            const el = document.getElementById(stat.name);
            if (el) el.textContent = stat.base_stat;
        });

        const typesEl = document.getElementById("types");
        typesEl.innerHTML = ""; // clear previous types
        details.types.forEach(t => {
            const span = document.createElement("span");
            span.textContent = t.name.toUpperCase();
            typesEl.appendChild(span);
        });

    } catch (err) {
        alert("Creature not found");
    }
}
