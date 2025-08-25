# Guide de Déploiement - Conjugaison Française

## 📋 Étapes pour mettre votre site en ligne GRATUITEMENT

### Étape 1: Créer un compte Heroku
1. Allez sur https://heroku.com
2. Cliquez sur "Sign up" (gratuit)
3. Remplissez le formulaire d'inscription
4. Confirmez votre email

### Étape 2: Installer Heroku CLI
**Windows:**
- Téléchargez depuis: https://devcenter.heroku.com/articles/heroku-cli
- Exécutez l'installateur

**macOS:**
```bash
brew tap heroku/brew && brew install heroku
```

**Linux (Ubuntu/Debian):**
```bash
sudo snap install heroku --classic
```

### Étape 3: Se connecter à Heroku
Ouvrez le terminal/CMD et tapez:
```bash
heroku login
```
Suivez les instructions pour vous connecter.

### Étape 4: Préparer votre application
Dans le dossier de votre projet, initialisez Git si ce n'est pas déjà fait:
```bash
git init
git add .
git commit -m "Premier déploiement - Conjugaison française"
```

### Étape 5: Créer l'application Heroku
```bash
heroku create conjugaison-francaise-votre-nom
```
(Remplacez "votre-nom" par votre nom ou quelque chose d'unique)

### Étape 6: Déployer
```bash
git push heroku main
```

### Étape 7: Ouvrir votre site
```bash
heroku open
```

## ✅ Vérification

Vérifiez que:
1. Le site s'ouvre correctement
2. Vous pouvez rechercher des verbes (ex: "aimer")
3. Les conjugaisons s'affichent
4. L'API fonctionne: ajoutez `/api/health` à votre URL

## 🌐 Votre URL

Votre site sera accessible à:
`https://conjugaison-francaise-votre-nom.herokuapp.com`

## 🔧 Problèmes courants

**Problème:** "Error: Cannot find module"
**Solution:** Vérifiez que `npm install` a bien fonctionné

**Problème:** Le site charge mais l'API ne répond pas
**Solution:** Vérifiez `/api/health` pour tester l'API

**Problème:** Erreur de port
**Solution:** Le fichier `server.js` est déjà configuré correctement

## 📞 Support

Si vous avez des problèmes:
1. Vérifiez les logs: `heroku logs --tail`
2. Consultez la documentation Heroku
3. Les erreurs sont généralement affichées pendant le déploiement

## 🎉 Félicitations!

Votre site de conjugaison française est maintenant en ligne et accessible partout dans le monde!

**URL de votre API:** `https://votre-app.herokuapp.com/api`
**URL de votre site:** `https://votre-app.herokuapp.com`

Vous pouvez maintenant partager le lien avec vos amis, étudiants, ou l'utiliser pour apprendre le français!
