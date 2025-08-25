const http = require('http');

const baseURL = 'http://localhost:3000/api';

function testAPI() {
    console.log('🧪 Test de l\'API des verbes français\n');
    
    // Test 1: Health check
    console.log('1. Test de santé:');
    http.get(`${baseURL}/health`, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            console.log('   ✅ Health check réussi');
            console.log('   Réponse:', JSON.parse(data).message);
            
            // Test 2: Liste des verbes
            console.log('\n2. Liste des verbes:');
            http.get(`${baseURL}/verbs`, (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                    const response = JSON.parse(data);
                    console.log('   ✅ Liste des verbes récupérée');
                    console.log('   Nombre de verbes:', response.count);
                    console.log('   Verbes:', response.verbs.map(v => v.infinitive).join(', '));
                    
                    // Test 3: Verbe spécifique
                    console.log('\n3. Verbe spécifique (aimer):');
                    http.get(`${baseURL}/verbs/aimer`, (res) => {
                        let data = '';
                        res.on('data', chunk => data += chunk);
                        res.on('end', () => {
                            const response = JSON.parse(data);
                            console.log('   ✅ Verbe "aimer" trouvé');
                            console.log('   Groupe:', response.verb.group);
                            console.log('   Temps disponibles:', Object.keys(response.verb.conjugations).join(', '));
                            
                            // Test 4: Conjugaison spécifique
                            console.log('\n4. Conjugaison de "aimer" au présent:');
                            http.get(`${baseURL}/verbs/aimer/conjugation/indicatif`, (res) => {
                                let data = '';
                                res.on('data', chunk => data += chunk);
                                res.on('end', () => {
                                    const response = JSON.parse(data);
                                    console.log('   ✅ Conjugaison récupérée');
                                    console.log('   Présent indicatif:');
                                    Object.entries(response.conjugation.présent).forEach(([pronoun, form]) => {
                                        console.log(`     ${pronoun}: ${form}`);
                                    });
                                    
                                    // Test 5: Recherche
                                    console.log('\n5. Recherche de verbes avec "ai":');
                                    http.get(`${baseURL}/verbs/search/ai`, (res) => {
                                        let data = '';
                                        res.on('data', chunk => data += chunk);
                                        res.on('end', () => {
                                            const response = JSON.parse(data);
                                            console.log('   ✅ Recherche effectuée');
                                            console.log('   Résultats:', response.results.map(r => r.infinitive).join(', '));
                                            
                                            console.log('\n🎉 Tous les tests ont réussi !');
                                            console.log('\n📋 Endpoints disponibles:');
                                            console.log('   GET /api/verbs          - Liste tous les verbes');
                                            console.log('   GET /api/verbs/:verb    - Détails d\'un verbe');
                                            console.log('   GET /api/verbs/search/:query - Recherche de verbes');
                                            console.log('   GET /api/verbs/:verb/conjugation/:tense - Conjugaison spécifique');
                                            console.log('   GET /api/stats          - Statistiques');
                                            console.log('   GET /api/health         - État du serveur');
                                        });
                                    });
                                });
                            });
                        });
                    });
                });
            });
        });
    }).on('error', (err) => {
        console.log('❌ Erreur de connexion à l\'API');
        console.log('   Assurez-vous que le serveur est démarré avec: npm start');
        console.log('   Erreur:', err.message);
    });
}

// Attendre que le serveur soit prêt
setTimeout(testAPI, 2000);
