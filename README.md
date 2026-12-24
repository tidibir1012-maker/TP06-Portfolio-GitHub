	
# TP06 - Portfolio GitHub automatisé

**FRA1511 - Architecture et Développement d'API REST**  
**ENASTIC**

## 1. Présentation du projet

Ce projet consiste à développer un portfolio GitHub automatisé permettant de récupérer et d'afficher les dépôts publics d'un utilisateur GitHub à partir de son nom d'utilisateur.

L'application utilise l'API REST GitHub pour récupérer automatiquement les informations des dépôts.

## 2. Objectifs

- Récupérer les dépôts publics d'un utilisateur GitHub.
- Afficher les informations des dépôts.
- Filtrer les dépôts selon leur langage de programmation.
- Afficher le nombre total de dépôts.
- Gérer les erreurs liées aux requêtes API.

## 3. Technologies utilisées

- HTML5 : structure de la page.
- CSS3 : mise en forme et design.
- JavaScript : récupération et affichage des données.
- GitHub REST API : accès aux dépôts publics.
- Postman : tests des requêtes API.
- Python 3 : simulation d'une erreur HTTP 500.
- GitHub Pages : hébergement du portfolio.

## 4. Fonctionnement

L'utilisateur saisit son nom d'utilisateur GitHub dans le formulaire.

L'application envoie une requête GET à l'API GitHub :

`https://api.github.com/users/{username}/repos?per_page=100&sort=updated`

Les dépôts récupérés sont affichés automatiquement avec :

- Le nom du dépôt.
- Sa description.
- Son langage de programmation.
- Son nombre d'étoiles.
- Un lien vers GitHub.

L'utilisateur peut également filtrer les dépôts selon leur langage.

## 5. Structure du projet

```text
TP06-Portfolio-GitHub/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
├── captures/
│   ├── Test_01_GET_200_OK.png.png
│   ├── Test_02_GET_404_Not_Found.png.png
│   └── test-500.png.png
│
└── test-api/
    └── server.py
```

## 6. Tests réalisés avec Postman

Trois tests HTTP ont été réalisés.

### Test 1 : GET - 200 OK

Récupération des dépôts publics de l'utilisateur `octocat`.

Résultat attendu : 200 OK.

### Test 2 : GET - 404 Not Found

Recherche d'un utilisateur GitHub inexistant.

Résultat attendu : 404 Not Found.

### Test 3 : GET - 500 Internal Server Error

Simulation d'une erreur interne avec un serveur local Python.

Adresse utilisée :

`http://localhost:8000/erreur-500`

Résultat attendu : 500 Internal Server Error.

**Remarque :** cette erreur 500 est simulée localement. Elle ne provient pas directement de GitHub.

Les captures des trois tests sont disponibles dans le dossier `captures/`.

## 7. Déploiement en ligne

Le portfolio est hébergé gratuitement avec GitHub Pages.

**Lien du portfolio :**

https://tidibir1012-maker.github.io/TP06-Portfolio-GitHub/

Le site permet de rechercher les dépôts publics de différents utilisateurs GitHub directement depuis un navigateur.

## 8. Installation et utilisation

1. Télécharger ou cloner le projet.
2. Ouvrir le dossier `TP06-Portfolio-GitHub`.
3. Ouvrir le fichier `index.html` dans un navigateur.
4. Saisir un nom d'utilisateur GitHub.
5. Cliquer sur le bouton de recherche.
6. Consulter les dépôts et utiliser le filtre par langage.

Une connexion Internet est nécessaire pour récupérer les dépôts depuis l'API GitHub.
## 9. Auteur


Projet réalisé dans le cadre du TP06 - Portfolio GitHub automatisé.


**Nom et prénom :** MAHAMAT MORÉ TIDIBIR  
**Université :** ENASTIC – Antenne d'Amdjarass  
**Filière :** Développement des Applications Web et Mobiles (DAWM)  
**Niveau :** Licence 3  
**Année universitaire :** 2026–2027  
**Matière :** FRA1511 – Architecture et Développement d'API REST  
**Projet :** TP06 – Portfolio GitHub automatisé
