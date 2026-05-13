# 🏙️ CityBot-Pro — NOVA, le chatbot citoyen de NeoVille

> Projet de Synthèse N°2 | Module : Développer un chatbot avec React  
> **Étudiante :** Aya El Ghouli

---

## 📖 Description du projet

**CityBot-Pro** est une application React simulant le portail citoyen de **NeoVille**, une métropole intelligente fictive en 2032.

L'assistant **NOVA** (Navigateur Officiel de la Ville Augmentée) permet aux citoyens de :
- Consulter les services municipaux
- Signaler des problèmes urbains via un formulaire structuré
- Obtenir des réponses instantanées via le chat
- Personnaliser leur expérience (nom, langue, thème)

Toutes les données proviennent d'un fichier **Mock API REST local** (`citybot_mock_api.json`) simulé avec `fetch + setTimeout`.

---

## 🚀 Installation et lancement

### Prérequis
- Node.js v18+
- npm

### Étapes

```bash
# 1. Extraire le projet
cd citybot-pro

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur : **http://localhost:5173**

---

## 🗂️ Structure du projet

```
src/
├── components/
│   └── Navbar.jsx            # Barre de navigation réutilisable
├── pages/
│   ├── Home.jsx              # Accueil citoyen
│   ├── Chat.jsx              # Chat avec NOVA
│   ├── Reports.jsx           # Formulaire de signalement
│   ├── Services.jsx          # Liste des services municipaux
│   ├── ServiceDetail.jsx     # Détail d'un service (/services/:id)
│   ├── Settings.jsx          # Paramètres utilisateur
│   └── NotFound.jsx          # Page 404
├── context/
│   └── UserContext.jsx       # Contexte global (nom, langue, thème)
├── reducers/
│   ├── chatReducer.js        # Gestion des messages et loading
│   └── reportsReducer.js     # Gestion des signalements
├── data/
│   └── citybot_mock_api.json # Mock API REST locale
├── App.jsx                   # Router principal
└── main.jsx                  # Point d'entrée
```

---

## ⚙️ Choix techniques

### Pourquoi useReducer plutôt que Redux ?

Ce projet valide la maîtrise des outils **natifs React** sans dépendances externes :

| Critère | Redux | useReducer + useContext |
|---|---|---|
| Installation | `npm install @reduxjs/toolkit` | Aucune — natif React |
| Complexité | Plus de fichiers | Plus simple |
| Adapté pour | Grands projets | Projets moyens |
| Ce projet | ❌ Interdit | ✅ Obligatoire |

### useContext
Remplace Redux pour partager les données globales (nom, langue, thème) entre toutes les pages sans passer par des props.

### Simulation Mock API
Chaque appel de données simule une requête asynchrone avec `setTimeout` + `isLoading` pour reproduire un comportement REST réaliste.

---

## 🗺️ Routes implémentées

| Route | Page | Description |
|---|---|---|
| `/` | Home | Accueil citoyen + services |
| `/chat` | Chat | Conversation avec NOVA |
| `/reports` | Reports | Formulaire de signalement |
| `/services` | Services | Liste des services municipaux |
| `/services/:id` | ServiceDetail | Détail d'un service (route dynamique) |
| `/settings` | Settings | Paramètres utilisateur |
| `*` | NotFound | Page 404 personnalisée |

---

## 🎯 Fonctionnalités

- ✅ Chat avec NOVA — réponses intelligentes par triggers
- ✅ Skeleton loader pendant le chargement simulé
- ✅ Formulaire de signalement avec validation des champs
- ✅ Confirmation visuelle (toast) après soumission
- ✅ Historique des signalements soumis
- ✅ Liste des services chargée en async avec loading
- ✅ Page de détail par service via route dynamique `/services/:id`
- ✅ Modification du nom du citoyen via useContext
- ✅ Mode sombre / clair
- ✅ Langue FR / EN
- ✅ Design responsive (mobile & desktop)
- ✅ Page 404 personnalisée

---

## 👩‍💻 Auteure

**Aya El Ghouli**  
Module : Développer un chatbot avec React