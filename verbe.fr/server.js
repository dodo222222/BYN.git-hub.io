const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir les fichiers statiques (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Charger les données des verbes
const verbsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'verbs.json'), 'utf8'));

// Routes API

// GET /api/verbs - Tous les verbes
app.get('/api/verbs', (req, res) => {
    try {
        const verbs = verbsData.verbs.map(verb => ({
            infinitive: verb.infinitive,
            group: getVerbGroup(verb.infinitive),
            available_tenses: Object.keys(verb.conjugations || {})
        }));
        
        res.json({
            success: true,
            count: verbs.length,
            verbs: verbs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur lors du chargement des verbes'
        });
    }
});

// GET /api/verbs/:infinitive - Verbe spécifique
app.get('/api/verbs/:infinitive', (req, res) => {
    try {
        const infinitive = req.params.infinitive.toLowerCase();
        const verb = verbsData.verbs.find(v => v.infinitive.toLowerCase() === infinitive);
        
        if (!verb) {
            return res.status(404).json({
                success: false,
                error: `Verbe "${infinitive}" non trouvé`
            });
        }
        
        res.json({
            success: true,
            verb: {
                infinitive: verb.infinitive,
                group: getVerbGroup(verb.infinitive),
                conjugations: verb.conjugations
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la recherche du verbe'
        });
    }
});

// GET /api/verbs/search/:query - Recherche de verbes
app.get('/api/verbs/search/:query', (req, res) => {
    try {
        const query = req.params.query.toLowerCase();
        const limit = parseInt(req.query.limit) || 10;
        
        const results = verbsData.verbs
            .filter(verb => verb.infinitive.toLowerCase().includes(query))
            .slice(0, limit)
            .map(verb => ({
                infinitive: verb.infinitive,
                group: getVerbGroup(verb.infinitive),
                match_score: calculateMatchScore(verb.infinitive, query)
            }))
            .sort((a, b) => b.match_score - a.match_score);
        
        res.json({
            success: true,
            query: query,
            count: results.length,
            results: results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la recherche'
        });
    }
});

// GET /api/verbs/:infinitive/conjugation/:tense - Conjugaison spécifique
app.get('/api/verbs/:infinitive/conjugation/:tense', (req, res) => {
    try {
        const infinitive = req.params.infinitive.toLowerCase();
        const tense = req.params.tense.toLowerCase();
        
        const verb = verbsData.verbs.find(v => v.infinitive.toLowerCase() === infinitive);
        
        if (!verb) {
            return res.status(404).json({
                success: false,
                error: `Verbe "${infinitive}" non trouvé`
            });
        }
        
        if (!verb.conjugations || !verb.conjugations[tense]) {
            return res.status(404).json({
                success: false,
                error: `Conjugaison "${tense}" non disponible pour le verbe "${infinitive}"`
            });
        }
        
        res.json({
            success: true,
            verb: infinitive,
            tense: tense,
            conjugation: verb.conjugations[tense]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération de la conjugaison'
        });
    }
});

// GET /api/stats - Statistiques de l'API
app.get('/api/stats', (req, res) => {
    try {
        const totalVerbs = verbsData.verbs.length;
        const groups = {};
        
        verbsData.verbs.forEach(verb => {
            const group = getVerbGroup(verb.infinitive);
            groups[group] = (groups[group] || 0) + 1;
        });
        
        res.json({
            success: true,
            stats: {
                total_verbs: totalVerbs,
                verb_groups: groups,
                available_tenses: ['indicatif', 'subjonctif', 'conditionnel', 'impératif', 'participe', 'infinitif', 'gérondif']
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Erreur lors de la récupération des statistiques'
        });
    }
});

// Fonctions utilitaires
function getVerbGroup(infinitive) {
    if (infinitive.endsWith('er')) return '1er groupe (-er)';
    if (infinitive.endsWith('ir')) return '2ème groupe (-ir)';
    if (infinitive.endsWith('re')) return '3ème groupe (-re)';
    return 'Irregular';
}

function calculateMatchScore(infinitive, query) {
    if (infinitive === query) return 100;
    if (infinitive.startsWith(query)) return 80;
    if (infinitive.includes(query)) return 60;
    return 30;
}

// Route de santé
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API des verbes français en ligne',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Documentation de l'API
app.get('/api', (req, res) => {
    res.json({
        success: true,
        message: 'API RESTful pour les verbes français',
        endpoints: {
            'GET /api/verbs': 'Liste de tous les verbes',
            'GET /api/verbs/:infinitive': 'Détails d\'un verbe spécifique',
            'GET /api/verbs/search/:query': 'Recherche de verbes',
            'GET /api/verbs/:infinitive/conjugation/:tense': 'Conjugaison spécifique',
            'GET /api/stats': 'Statistiques de la base de données',
            'GET /api/health': 'État du serveur'
        },
        example: 'GET /api/verbs/aimer'
    });
});

// Gestion des routes non trouvées
app.use('/api/*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint API non trouvé'
    });
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur API démarré sur le port ${PORT}`);
    console.log(`📚 Documentation: http://localhost:${PORT}/api`);
    console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
    console.log(`🔍 Total verbes chargés: ${verbsData.verbs.length}`);
});

module.exports = app;
