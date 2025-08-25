// Search functionality for verb conjugation website

class VerbSearch {
    constructor() {
        this.searchInput = document.getElementById('verb-search');
        this.suggestionsContainer = document.getElementById('suggestions');
        this.setupSearch();
    }

    setupSearch() {
        if (this.searchInput) {
            this.searchInput.addEventListener('focus', () => {
                this.showSuggestions('');
            });

            this.searchInput.addEventListener('blur', () => {
                // Delay hiding to allow clicking on suggestions
                setTimeout(() => {
                    this.hideSuggestions();
                }, 200);
            });

            // Prevent form submission on enter
            this.searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleSearch();
                }
            });
        }
    }

    handleSearch() {
        const query = this.searchInput.value.trim();
        if (query) {
            this.performSearch(query);
        }
    }

    performSearch(query) {
        if (window.verbConjugator) {
            window.verbConjugator.performSearch(query);
        } else {
            console.error('Verb conjugator not initialized');
        }
    }

    showSuggestions(query) {
        if (!this.suggestionsContainer) return;

        const verbs = window.verbConjugator?.verbs || [];
        const filteredVerbs = this.filterVerbs(query, verbs);

        if (filteredVerbs.length === 0) {
            this.hideSuggestions();
            return;
        }

        this.suggestionsContainer.innerHTML = '';
        this.suggestionsContainer.style.display = 'block';

        filteredVerbs.forEach(verb => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            suggestionItem.textContent = verb.infinitive;
            suggestionItem.addEventListener('click', () => {
                this.selectSuggestion(verb.infinitive);
            });
            suggestionItem.addEventListener('mousedown', (e) => {
                e.preventDefault(); // Prevent input blur
            });
            this.suggestionsContainer.appendChild(suggestionItem);
        });
    }

    filterVerbs(query, verbs) {
        if (!query) {
            // Return popular verbs when query is empty
            return verbs.filter(verb => 
                ['aimer', 'aller', 'avoir', 'être', 'finir', 'prendre'].includes(verb.infinitive)
            ).slice(0, 5);
        }

        query = query.toLowerCase();
        return verbs
            .filter(verb => verb.infinitive.toLowerCase().includes(query))
            .sort((a, b) => {
                // Sort by relevance (exact match first, then starts with, then contains)
                const aStartsWith = a.infinitive.toLowerCase().startsWith(query);
                const bStartsWith = b.infinitive.toLowerCase().startsWith(query);
                
                if (aStartsWith && !bStartsWith) return -1;
                if (!aStartsWith && bStartsWith) return 1;
                
                return a.infinitive.localeCompare(b.infinitive);
            })
            .slice(0, 8); // Limit to 8 suggestions
    }

    selectSuggestion(verb) {
        if (this.searchInput) {
            this.searchInput.value = verb;
            this.searchInput.focus();
        }
        this.hideSuggestions();
        this.performSearch(verb);
    }

    hideSuggestions() {
        if (this.suggestionsContainer) {
            this.suggestionsContainer.style.display = 'none';
        }
    }

    // Public method to trigger suggestions from other modules
    triggerSuggestions(query) {
        this.showSuggestions(query);
    }
}

// Initialize search when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.verbSearch = new VerbSearch();
});

// Global function for suggestions handling
window.handleSuggestions = function(query, verbs) {
    if (window.verbSearch) {
        window.verbSearch.triggerSuggestions(query);
    }
};

// Function to show similar verbs when search fails
window.showSimilarVerbs = function(query, verbs) {
    if (!window.verbSearch) return;

    const similarVerbs = findSimilarVerbs(query, verbs);
    
    if (similarVerbs.length > 0) {
        const suggestionsContainer = document.getElementById('suggestions');
        if (suggestionsContainer) {
            suggestionsContainer.innerHTML = '';
            suggestionsContainer.style.display = 'block';

            const header = document.createElement('div');
            header.className = 'suggestion-header';
            header.textContent = 'Verbes similaires:';
            suggestionsContainer.appendChild(header);

            similarVerbs.forEach(verb => {
                const suggestionItem = document.createElement('div');
                suggestionItem.className = 'suggestion-item';
                suggestionItem.textContent = verb.infinitive;
                suggestionItem.addEventListener('click', () => {
                    if (window.verbSearch) {
                        window.verbSearch.selectSuggestion(verb.infinitive);
                    }
                });
                suggestionsContainer.appendChild(suggestionItem);
            });
        }
    }
};

// Levenshtein distance function for finding similar verbs
function findSimilarVerbs(query, verbs, maxDistance = 2) {
    query = query.toLowerCase();
    return verbs
        .filter(verb => {
            const distance = levenshteinDistance(query, verb.infinitive.toLowerCase());
            return distance <= maxDistance && distance > 0;
        })
        .sort((a, b) => {
            const distA = levenshteinDistance(query, a.infinitive.toLowerCase());
            const distB = levenshteinDistance(query, b.infinitive.toLowerCase());
            return distA - distB;
        })
        .slice(0, 5);
}

// Levenshtein distance implementation
function levenshteinDistance(a, b) {
    const matrix = [];

    // Initialize matrix
    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    // Fill the matrix
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1, // substitution
                    matrix[i][j - 1] + 1,     // insertion
                    matrix[i - 1][j] + 1      // deletion
                );
            }
        }
    }

    return matrix[b.length][a.length];
}

// Export for other modules
window.VerbSearch = VerbSearch;
window.levenshteinDistance = levenshteinDistance;
