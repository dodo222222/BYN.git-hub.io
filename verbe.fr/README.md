# Conjugaison Française - API et Site Web

Une application complète pour la conjugaison des verbes français avec interface web et API RESTful.

## 🚀 Déploiement sur Heroku (Gratuit)

### Prérequis
- Compte Heroku gratuit
- Git installé sur votre machine
- Heroku CLI installé

### Étapes de déploiement

1. **Installer Heroku CLI**
   ```bash
   # Sur Windows - Télécharger depuis https://devcenter.heroku.com/articles/heroku-cli
   # Sur macOS
   brew tap heroku/brew && brew install heroku
   # Sur Ubuntu
   sudo snap install heroku --classic
   ```

2. **Se connecter à Heroku**
   ```bash
   heroku login
   ```

3. **Créer une application Heroku**
   ```bash
   heroku create votre-nom-d-app-conjugaison
   ```

4. **Initialiser Git (si pas déjà fait)**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Conjugaison française"
   ```

5. **Déployer sur Heroku**
   ```bash
   git push heroku main
   ```

6. **Ouvrir l'application**
   ```bash
   heroku open
   ```

### 📋 Vérification du déploiement

Après le déploiement, vérifiez que:
- L'application s'ouvre correctement
- L'API fonctionne: `https://votre-app.herokuapp.com/api/health`
- La recherche de verbes fonctionne: `https://votre-app.herokuapp.com/api/verbs/aimer`

## 🌐 Utilisation

### Interface Web
- Accédez à l'URL de votre application Heroku
- Tapez un verbe français dans la barre de recherche
- Utilisez les suggestions pour corriger les fautes de frappe
- Consultez les conjugaisons complètes

### API Endpoints

- `GET /api/verbs` - Liste tous les verbes
- `GET /api/verbs/:infinitive` - Détails d'un verbe spécifique
- `GET /api/verbs/search/:query` - Recherche de verbes
- `GET /api/verbs/:infinitive/conjugation/:tense` - Conjugaison spécifique
- `GET /api/stats` - Statistiques de la base de données
- `GET /api/health` - État du serveur

## 🛠 Développement Local

```bash
# Installation
npm install

# Démarrage en mode développement
npm run dev

# Démarrage en mode production
npm start
```

## 📊 Fonctionnalités

- ✅ Recherche en temps réel avec suggestions
- ✅ Conjugaison complète à tous les temps
- ✅ Interface responsive
- ✅ API RESTful
- ✅ Base de données de verbes français
- ✅ Groupes de verbes (1er, 2ème, 3ème groupe)

## 🎯 Exemples de verbes testés

- aimer (1er groupe)
- finir (2ème groupe)
- prendre (3ème groupe)
- aller (irrégulier)
- avoir (irrégulier)
- être (irrégulier)

## 📝 Notes

- L'application utilise Node.js et Express.js
- Les données sont stockées dans `data/verbs.json`
- Le frontend est en HTML/CSS/JavaScript vanilla
- CORS est activé pour les requêtes API

## 🔧 Configuration

Le port est configuré automatiquement via la variable d'environnement `PORT` pour Heroku, avec une valeur par défaut de 3000 en local.

---

**Déployé avec ❤️ sur Heroku**
