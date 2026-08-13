// ======================================
// URL POKÉAPI
// ======================================

const BASE_URL = "https://pokeapi.co/api/v2/";


// ======================================
// ELEMENT HTML
// ======================================

const pokemonContainer =
    document.getElementById("pokemonContainer");

const pokemonDetail =
    document.getElementById("pokemonDetail");

const searchInput =
    document.getElementById("searchInput");

const searchButton =
    document.getElementById("searchButton");

const showAllButton =
    document.getElementById("showAllButton");

const loading =
    document.getElementById("loading");

const errorMessage =
    document.getElementById("errorMessage");


// ======================================
// MENGAMBIL DATA POKEMON
// ======================================

async function getPokemonList() {

    loading.style.display = "block";

    loading.textContent =
        "Memuat data Pokémon...";

    errorMessage.textContent = "";

    pokemonContainer.innerHTML = "";

    try {

        const response = await fetch(
            `${BASE_URL}pokemon?limit=20`
        );

        const data = await response.json();

        for (const pokemon of data.results) {

            const detailResponse =
                await fetch(pokemon.url);

            const detail =
                await detailResponse.json();

            createPokemonCard(detail);
        }

        loading.style.display = "none";

    } catch (error) {

        loading.textContent = "";

        errorMessage.textContent =
            "Gagal mengambil data Pokémon.";

        console.error(error);
    }
}


// ======================================
// MEMBUAT CARD POKEMON
// ======================================

function createPokemonCard(pokemon) {

    const card =
        document.createElement("div");

    card.classList.add("pokemon-card");

    const types =
        pokemon.types
        .map(item => {
            return `
                <span class="type">
                    ${item.type.name}
                </span>
            `;
        })
        .join("");

    card.innerHTML = `

        <img
            src="${pokemon.sprites.other["official-artwork"].front_default}"
            alt="${pokemon.name}"
        >

        <p class="pokemon-id">
            #${String(pokemon.id).padStart(3, "0")}
        </p>

        <h3>
            ${pokemon.name}
        </h3>

        <div>
            ${types}
        </div>

        <button
            onclick="getPokemonDetail('${pokemon.name}')"
            style="
                margin-top:15px;
                padding:10px 15px;
                border:none;
                border-radius:8px;
                background:#e3350d;
                color:white;
                cursor:pointer;
            "
        >
            Lihat Detail
        </button>
    `;

    pokemonContainer.appendChild(card);
}


// ======================================
// DETAIL POKEMON
// ======================================

async function getPokemonDetail(name) {

    loading.style.display = "block";

    loading.textContent =
        "Mengambil informasi Pokémon...";

    errorMessage.textContent = "";

    pokemonDetail.innerHTML = "";

    try {

        const response = await fetch(
            `${BASE_URL}pokemon/${name}`
        );

        if (!response.ok) {
            throw new Error(
                "Pokémon tidak ditemukan"
            );
        }

        const pokemon =
            await response.json();

        showPokemonDetail(pokemon);

        loading.style.display = "none";

        pokemonDetail.scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        loading.style.display = "none";

        errorMessage.textContent =
            "Pokémon tidak ditemukan.";

        console.error(error);
    }
}


// ======================================
// MENAMPILKAN DETAIL
// ======================================

function showPokemonDetail(pokemon) {

    const types =
        pokemon.types
        .map(item => {
            return `
                <span class="type">
                    ${item.type.name}
                </span>
            `;
        })
        .join("");

    const stats =
        pokemon.stats
        .map(item => {

            const value = item.base_stat;

            const percentage =
                Math.min(value, 150) / 150 * 100;

            return `

                <div class="stat">

                    <div class="stat-name">

                        <span>
                            ${formatStatName(
                                item.stat.name
                            )}
                        </span>

                        <strong>
                            ${value}
                        </strong>

                    </div>

                    <div class="stat-bar">

                        <div
                            class="stat-fill"
                            style="
                                width:${percentage}%
                            "
                        ></div>

                    </div>

                </div>
            `;
        })
        .join("");


    pokemonDetail.innerHTML = `

        <div class="detail-card">

            <img
                class="detail-image"
                src="${pokemon.sprites.other["official-artwork"].front_default}"
                alt="${pokemon.name}"
            >

            <div class="detail-info">

                <h2>
                    ${pokemon.name}
                </h2>

                <p>
                    ID Pokémon:
                    <strong>
                        #${String(pokemon.id).padStart(3, "0")}
                    </strong>
                </p>

                <div style="margin-top:15px;">
                    ${types}
                </div>


                <div class="info-list">

                    <div class="info-item">
                        <strong>📏 Tinggi</strong>
                        <br>
                        ${pokemon.height / 10} meter
                    </div>

                    <div class="info-item">
                        <strong>⚖️ Berat</strong>
                        <br>
                        ${pokemon.weight / 10} kg
                    </div>

                    <div class="info-item">
                        <strong>💪 Experience</strong>
                        <br>
                        ${pokemon.base_experience}
                    </div>

                    <div class="info-item">
                        <strong>🎯 Kemampuan</strong>
                        <br>
                        ${pokemon.abilities.length}
                    </div>

                </div>


                <h3>
                    📊 Statistik
                </h3>

                <div class="stats">
                    ${stats}
                </div>

            </div>

        </div>
    `;
}


// ======================================
// FORMAT NAMA STAT
// ======================================

function formatStatName(name) {

    const names = {

        hp: "❤️ HP",

        attack: "⚔️ Attack",

        defense: "🛡️ Defense",

        "special-attack":
            "✨ Special Attack",

        "special-defense":
            "🔰 Special Defense",

        speed:
            "⚡ Speed"
    };

    return names[name] || name;
}


// ======================================
// FITUR SEARCH
// ======================================

async function searchPokemon() {

    const name =
        searchInput.value
        .toLowerCase()
        .trim();

    if (name === "") {

        errorMessage.textContent =
            "Masukkan nama Pokémon terlebih dahulu.";

        return;
    }

    await getPokemonDetail(name);
}


// ======================================
// EVENT SEARCH
// ======================================

searchButton.addEventListener(
    "click",
    searchPokemon
);


// ======================================
// ENTER UNTUK SEARCH
// ======================================

searchInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            searchPokemon();
        }

    }
);


// ======================================
// TOMBOL SEMUA POKEMON
// ======================================

showAllButton.addEventListener(
    "click",
    function() {

        pokemonDetail.innerHTML = "";

        getPokemonList();

    }
);


// ======================================
// JALANKAN SAAT WEBSITE DIBUKA
// ======================================

getPokemonList();