import verbsData from '../data/verbs.json';

// Main application logic for French Verb Conjugation Website

class VerbConjugator {
    constructor() {
        this.verbs = verbsData.verbs; // Load verbs directly from the imported JSON
        this.currentVerb = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.handlePageSpecificLogic();
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('verb-search');
        const searchButton = document.getElementById('search-button');
        const verbChips = document.querySelectorAll('.verb-chip');

        if (searchInput && searchButton) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearchInput(e.target.value);
            });

            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch(searchInput.value);
                }
            });

            searchButton.addEventListener('click', () => {
                this.performSearch(searchInput.value);
            });
        }

        // Verb chips (quick search buttons)
        verbChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const verb = chip.getAttribute('data-verb');
                this.performSearch(verb);
            });
        });

        // Tense navigation
        const tenseButtons = document.querySelectorAll('.tense-btn');
        tenseButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.handleTenseChange(button.getAttribute('data-tense'));
            });
        });
    }

    handlePageSpecificLogic() {
        // Handle results page initialization
        if (window.location.pathname.includes('results.html')) {
            this.initializeResultsPage();
        }
    }

    handleSearchInput(query) {
        // This will be handled by the suggestions module
        if (window.handleSuggestions) {
            window.handleSuggestions(query, this.verbs);
        }
    }

    performSearch(query) {
        query = query.trim().toLowerCase();
        
        if (!query) {
            this.showError('Veuillez entrer un verbe');
            return;
        }

        const verb = this.findVerb(query);
        
        if (verb) {
            this.navigateToResults(verb);
        } else {
            this.showError(`Verbe "${query}" non trouvé`);
            // Show suggestions for similar verbs
            if (window.showSimilarVerbs) {
                window.showSimilarVerbs(query, this.verbs);
            }
        }
    }

    findVerb(query) {
        return this.verbs.find(v => 
            v.infinitive.toLowerCase() === query.toLowerCase()
        );
    }

    navigateToResults(verb) {
        // Store the verb in session storage for the results page
        sessionStorage.setItem('currentVerb', JSON.stringify(verb));
        window.location.href = 'results.html';
    }

    initializeResultsPage() {
        const verbData = sessionStorage.getItem('currentVerb');
        
        if (!verbData) {
            this.showError('Aucun verbe sélectionné');
            return;
        }

        try {
            this.currentVerb = JSON.parse(verbData);
            this.displayVerbInfo();
            this.displayConjugation('indicatif');
        } catch (error) {
            console.error('Error parsing verb data:', error);
            this.showError('Erreur de chargement des données du verbe');
        }
    }

    displayVerbInfo() {
        const titleElement = document.getElementById('verb-title');
        const groupElement = document.getElementById('verb-group');
        
        if (titleElement) {
            titleElement.textContent = this.currentVerb.infinitive;
        }
        
        if (groupElement) {
            // Simple group detection based on ending
            const infinitive = this.currentVerb.infinitive;
            let group = 'Irregular';
            
            if (infinitive.endsWith('er')) group = '1er groupe (-er)';
            else if (infinitive.endsWith('ir')) group = '2ème groupe (-ir)';
            else if (infinitive.endsWith('re')) group = '3ème groupe (-re)';
            
            groupElement.textContent = group;
        }
    }

    displayConjugation(tense) {
        const displayElement = document.getElementById('conjugation-display');
        
        if (!displayElement || !this.currentVerb) return;

        const conjugation = this.currentVerb.conjugations[tense];
        
        if (!conjugation) {
            displayElement.innerHTML = '<div class="error">Conjugaison non disponible pour ce temps</div>';
            return;
        }

        let html = `<h3 class="tense-title">${this.capitalizeFirst(tense)}</h3>`;
        
        Object.keys(conjugation).forEach(time => {
            const forms = conjugation[time];
            html += this.createConjugationTable(time, forms);
        });

        displayElement.innerHTML = html;
        
        // Update active tense button
        this.updateActiveTenseButton(tense);
    }

    createConjugationTable(time, forms) {
        let table = `
            <div class="time-section">
                <h4>${this.capitalizeFirst(time)}</h4>
                <table class="conjugation-table">
                    <thead>
                        <tr>
                            <th>Pronom</th>
                            <th>Conjugaison</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        Object.keys(forms).forEach(pronoun => {
            table += `
                <tr>
                    <td><strong>${pronoun}</strong></td>
                    <td>${forms[pronoun]}</td>
                </tr>
            `;
        });

        table += `
                    </tbody>
                </table>
            </div>
        `;

        return table;
    }

    handleTenseChange(tense) {
        this.displayConjugation(tense);
    }

    updateActiveTenseButton(activeTense) {
        const buttons = document.querySelectorAll('.tense-btn');
        buttons.forEach(button => {
            if (button.getAttribute('data-tense') === activeTense) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    }

    capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    showError(message) {
        // Remove existing errors
        const existingErrors = document.querySelectorAll('.error');
        existingErrors.forEach(error => error.remove());

        const errorDiv = document.createElement('div');
        errorDiv.className = 'error';
        errorDiv.textContent = message;

        // Insert error message appropriately based on page
        if (window.location.pathname.includes('results.html')) {
            const displayElement = document.getElementById('conjugation-display');
            if (displayElement) {
                displayElement.innerHTML = '';
                displayElement.appendChild(errorDiv);
            }
        } else {
            const searchContainer = document.querySelector('.search-container');
            if (searchContainer) {
                searchContainer.appendChild(errorDiv);
            }
        }

        // Auto-remove error after 5 seconds
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.verbConjugator = new VerbConjugator();
});

// Utility function to get verb by infinitive
function getVerbByInfinitive(infinitive) {
    if (window.verbConjugator) {
        return window.verbConjugator.findVerb(infinitive);
    }
    return null;
}

// Export for other modules
window.VerbConjugator = VerbConjugator;
this.verbs=verbsData.verbs
console.log('Chargement des verbes...');
console.log('Verbes chargés avec succès:', this.verbs.length);