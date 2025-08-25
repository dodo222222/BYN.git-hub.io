// Suggestions logic for handling typos and similar verbs

class Suggestions {
    constructor() {
        this.suggestionsContainer = document.getElementById('suggestions');
    }

    showSuggestions(query, verbs) {
        if (!this.suggestionsContainer) return;

        const similarVerbs = this.findSimilarVerbs(query, verbs);
        
        if (similarVerbs.length === 0) {
            this.hideSuggestions();
            return;
        }

        this.suggestionsContainer.innerHTML = '';
        this.suggestionsContainer.style.display = 'block';

        similarVerbs.forEach(verb => {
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

    findSimilarVerbs(query, verbs) {
        const maxDistance = 2; // Maximum distance for suggestions
        return verbs.filter(verb => {
            const distance = this.levenshteinDistance(query.toLowerCase(), verb.infinitive.toLowerCase());
            return distance <= maxDistance && distance > 0;
        });
    }

    selectSuggestion(verb) {
        const searchInput = document.getElementById('verb-search');
        if (searchInput) {
            searchInput.value = verb;
            searchInput.focus();
        }
        this.hideSuggestions();
        this.performSearch(verb);
    }

    hideSuggestions() {
        if (this.suggestionsContainer) {
            this.suggestionsContainer.style.display = 'none';
        }
    }

    levenshteinDistance(a, b) {
        const matrix = [];

        for (let i = 0; i <= b.length; i++) {
            matrix[i] = [i];
        }
        for (let j = 0; j <= a.length; j++) {
            matrix[0][j] = j;
        }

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
}

// Initialize suggestions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.suggestions = new Suggestions();
});

// Export for external use
window.Suggestions = Suggestions;
