// Récupération des éléments HTML
const usernameInput = document.getElementById("username");
const searchBtn = document.getElementById("searchBtn");
const languageFilter = document.getElementById("languageFilter");
const totalRepos = document.getElementById("totalRepos");
const repositoriesContainer = document.getElementById("repositories");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Stockage des dépôts
let allRepositories = [];

// Vérification du chargement du JavaScript
console.log("JavaScript chargé correctement !");

// Fonction de récupération des dépôts GitHub
async function fetchRepositories(username) {

    repositoriesContainer.innerHTML = "";
    error.textContent = "";
    loading.textContent = "Chargement des projets...";
    totalRepos.textContent = "0";

    languageFilter.innerHTML =
        '<option value="">Tous les langages</option>';

    allRepositories = [];

    try {

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`
        );

        if (!response.ok) {

            if (response.status === 404) {
                throw new Error("Utilisateur GitHub introuvable.");
            }

            if (response.status === 403) {
                throw new Error("Limite de requêtes GitHub atteinte. Réessayez plus tard.");
            }

            throw new Error(`Erreur HTTP : ${response.status}`);

        }

        const repositories = await response.json();

        allRepositories = repositories;

        totalRepos.textContent = repositories.length;

        if (repositories.length === 0) {
            loading.textContent = "Aucun dépôt public trouvé.";
            return;
        }

        loading.textContent = "";

        // Récupération des langages
        const languages = [
            ...new Set(
                repositories
                    .map(repo => repo.language)
                    .filter(language => language !== null)
            )
        ];

        // Remplissage du filtre
        languages.sort().forEach(language => {

            const option = document.createElement("option");

            option.value = language;
            option.textContent = language;

            languageFilter.appendChild(option);

        });

        // Affichage des projets
        displayRepositories(repositories);

    } catch (err) {

        loading.textContent = "";
        error.textContent = err.message;

        console.error("Erreur :", err);

    }

}

// Fonction d'affichage des dépôts
function displayRepositories(repositories) {

    repositoriesContainer.innerHTML = "";

    if (repositories.length === 0) {
        repositoriesContainer.textContent =
            "Aucun projet correspondant.";
        return;
    }

    repositories.forEach(repo => {

        const card = document.createElement("div");
        card.className = "repo-card";

        const title = document.createElement("h3");
        title.textContent = repo.name;

        const description = document.createElement("p");
        description.textContent =
            repo.description || "Aucune description disponible.";

        const language = document.createElement("p");
        language.textContent =
            "Langage : " + (repo.language || "Non précisé");

        const stars = document.createElement("p");
        stars.textContent =
            "⭐ Étoiles : " + repo.stargazers_count;

        const link = document.createElement("a");
        link.textContent = "Voir sur GitHub";
        link.href = repo.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(language);
        card.appendChild(stars);
        card.appendChild(link);

        repositoriesContainer.appendChild(card);

    });

}

// Fonction de filtrage
function filterRepositories() {

    const selectedLanguage = languageFilter.value;

    const filteredRepositories = selectedLanguage
        ? allRepositories.filter(
            repo => repo.language === selectedLanguage
        )
        : allRepositories;

    displayRepositories(filteredRepositories);

}

// Événement du bouton Rechercher
searchBtn.addEventListener("click", () => {

    console.log("LE BOUTON RECHERCHER FONCTIONNE !");

    const username = usernameInput.value.trim();

    if (username === "") {

        error.textContent =
            "Veuillez saisir un nom d'utilisateur GitHub.";

        return;

    }

    fetchRepositories(username);

});

// Événement du filtre
languageFilter.addEventListener("change", filterRepositories);

// Recherche avec la touche Entrée
usernameInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});