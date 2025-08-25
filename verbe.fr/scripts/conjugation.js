// Conjugation logic and patterns for French verbs

class VerbConjugation {
    constructor() {
        this.conjugationPatterns = this.initializePatterns();
    }

    initializePatterns() {
        return {
            // First group (-er verbs)
            'er': {
                'indicatif': {
                    'présent': {
                        'je': '{radical}e',
                        'tu': '{radical}es',
                        'il/elle/on': '{radical}e',
                        'nous': '{radical}ons',
                        'vous': '{radical}ez',
                        'ils/elles': '{radical}ent'
                    },
                    'imparfait': {
                        'je': '{radical}ais',
                        'tu': '{radical}ais',
                        'il/elle/on': '{radical}ait',
                        'nous': '{radical}ions',
                        'vous': '{radical}iez',
                        'ils/elles': '{radical}aient'
                    },
                    'futur simple': {
                        'je': '{radical}erai',
                        'tu': '{radical}eras',
                        'il/elle/on': '{radical}era',
                        'nous': '{radical}erons',
                        'vous': '{radical}erez',
                        'ils/elles': '{radical}eront'
                    }
                },
                'subjonctif': {
                    'présent': {
                        'que je': '{radical}e',
                        'que tu': '{radical}es',
                        'qu\'il/elle/on': '{radical}e',
                        'que nous': '{radical}ions',
                        'que vous': '{radical}iez',
                        'qu\'ils/elles': '{radical}ent'
                    }
                },
                'conditionnel': {
                    'présent': {
                        'je': '{radical}erais',
                        'tu': '{radical}erais',
                        'il/elle/on': '{radical}erait',
                        'nous': '{radical}erions',
                        'vous': '{radical}eriez',
                        'ils/elles': '{radical}eraient'
                    }
                },
                'impératif': {
                    'tu': '{radical}e',
                    'nous': '{radical}ons',
                    'vous': '{radical}ez'
                },
                'participe': {
                    'présent': '{radical}ant',
                    'passé': '{radical}é'
                },
                'infinitif': '{infinitive}',
                'gérondif': 'en {radical}ant'
            },

            // Second group (-ir verbs like finir)
            'ir': {
                'indicatif': {
                    'présent': {
                        'je': '{radical}is',
                        'tu': '{radical}is',
                        'il/elle/on': '{radical}it',
                        'nous': '{radical}issons',
                        'vous': '{radical}issez',
                        'ils/elles': '{radical}issent'
                    },
                    'imparfait': {
                        'je': '{radical}issais',
                        'tu': '{radical}issais',
                        'il/elle/on': '{radical}issait',
                        'nous': '{radical}issions',
                        'vous': '{radical}issiez',
                        'ils/elles': '{radical}issaient'
                    },
                    'futur simple': {
                        'je': '{radical}irai',
                        'tu': '{radical}iras',
                        'il/elle/on': '{radical}ira',
                        'nous': '{radical}irons',
                        'vous': '{radical}irez',
                        'ils/elles': '{radical}iront'
                    }
                },
                'subjonctif': {
                    'présent': {
                        'que je': '{radical}isse',
                        'que tu': '{radical}isses',
                        'qu\'il/elle/on': '{radical}isse',
                        'que nous': '{radical}issions',
                        'que vous': '{radical}issiez',
                        'qu\'ils/elles': '{radical}issent'
                    }
                },
                'conditionnel': {
                    'présent': {
                        'je': '{radical}irais',
                        'tu': '{radical}irais',
                        'il/elle/on': '{radical}irait',
                        'nous': '{radical}irions',
                        'vous': '{radical}iriez',
                        'ils/elles': '{radical}iraient'
                    }
                },
                'impératif': {
                    'tu': '{radical}is',
                    'nous': '{radical}issons',
                    'vous': '{radical}issez'
                },
                'participe': {
                    'présent': '{radical}issant',
                    'passé': '{radical}i'
                },
                'infinitif': '{infinitive}',
                'gérondif': 'en {radical}issant'
            }
        };
    }

    getVerbGroup(infinitive) {
        if (infinitive.endsWith('er')) return 'er';
        if (infinitive.endsWith('ir')) return 'ir';
        if (infinitive.endsWith('re')) return 're';
        return 'irregular';
    }

    getRadical(infinitive, group) {
        switch (group) {
            case 'er':
                return infinitive.slice(0, -2);
            case 'ir':
                return infinitive.slice(0, -2);
            case 're':
                return infinitive.slice(0, -2);
            default:
                return infinitive;
        }
    }

    conjugateVerb(infinitive, tense, time) {
        const group = this.getVerbGroup(infinitive);
        
        if (group === 'irregular') {
            return this.conjugateIrregularVerb(infinitive, tense, time);
        }

        const radical = this.getRadical(infinitive, group);
        const pattern = this.conjugationPatterns[group]?.[tense]?.[time];

        if (!pattern) {
            return null;
        }

        const conjugated = {};
        
        Object.keys(pattern).forEach(pronoun => {
            let form = pattern[pronoun]
                .replace('{radical}', radical)
                .replace('{infinitive}', infinitive);
            
            conjugated[pronoun] = form;
        });

        return conjugated;
    }

    conjugateIrregularVerb(infinitive, tense, time) {
        // This would contain logic for irregular verbs
        // For now, return null as we're using pre-defined conjugations
        return null;
    }

    // Method to generate all conjugations for a verb (for database generation)
    generateAllConjugations(infinitive) {
        const group = this.getVerbGroup(infinitive);
        const allConjugations = {};

        if (group === 'irregular') {
            return null;
        }

        Object.keys(this.conjugationPatterns[group]).forEach(tense => {
            allConjugations[tense] = {};
            
            Object.keys(this.conjugationPatterns[group][tense]).forEach(time => {
                const conjugation = this.conjugateVerb(infinitive, tense, time);
                if (conjugation) {
                    allConjugations[tense][time] = conjugation;
                }
            });
        });

        return allConjugations;
    }

    // Utility method to validate if a conjugation exists
    hasConjugation(verb, tense, time) {
        return verb.conjugations?.[tense]?.[time] !== undefined;
    }

    // Method to get available tenses for a verb
    getAvailableTenses(verb) {
        return Object.keys(verb.conjugations || {});
    }

    // Method to get available times for a specific tense
    getAvailableTimes(verb, tense) {
        return Object.keys(verb.conjugations?.[tense] || {});
    }
}

// Initialize conjugation system
document.addEventListener('DOMContentLoaded', () => {
    window.verbConjugation = new VerbConjugation();
});

// Utility functions for external use
window.getVerbConjugation = function(infinitive, tense, time) {
    if (window.verbConjugation) {
        return window.verbConjugation.conjugateVerb(infinitive, tense, time);
    }
    return null;
};

window.generateVerbConjugations = function(infinitive) {
    if (window.verbConjugation) {
        return window.verbConjugation.generateAllConjugations(infinitive);
    }
    return null;
};

window.getVerbGroup = function(infinitive) {
    if (window.verbConjugation) {
        return window.verbConjugation.getVerbGroup(infinitive);
    }
    return 'unknown';
};

// Export for testing and external use
window.VerbConjugation = VerbConjugation;
