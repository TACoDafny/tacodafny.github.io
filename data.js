// LLM Leaderboard Data
// Last updated: October 23, 2025

var leaderboardData = {
    models: [{"rank": 1, "name": "Claude 4 Sonnet", "verifyAtK20": 39.47, "easy": 52.63157894736842, "medium": 37.83783783783784, "hard": 26.31578947368421, "type": "Proprietary"}, {"rank": 2, "name": "GPT-5", "verifyAtK20": 23.68, "easy": 31.57894736842105, "medium": 24.324324324324326, "hard": 10.526315789473683, "type": "Proprietary"}, {"rank": 3, "name": "GPT-4o", "verifyAtK20": 17.11, "easy": 26.31578947368421, "medium": 16.666666666666664, "hard": 10.526315789473683, "type": "Proprietary"}, {"rank": 4, "name": "Qwen3-Coder 30B", "verifyAtK20": 9.21, "easy": 15.789473684210526, "medium": 5.405405405405405, "hard": 10.526315789473683, "type": "Open"}, {"rank": 5, "name": "Llama3.3 70B", "verifyAtK20": 6.58, "easy": 10.526315789473683, "medium": 8.108108108108109, "hard": 0.0, "type": "Open"}, {"rank": 6, "name": "Llama3.1 8B", "verifyAtK20": 0.0, "easy": 0.0, "medium": 0.0, "hard": 0.0, "type": "Open"}],

    // Performance data across different k values (number of attempts)
    attemptsData: { "Claude 4 Sonnet": [15.79, 21.05, 23.68, 26.32, 27.63, 27.63, 28.95, 28.95, 28.95, 31.58, 31.58, 34.21, 35.53, 35.53, 36.84, 36.84, 36.84, 38.16, 39.47, 39.47], "GPT-5": [3.95, 6.58, 10.53, 11.84, 13.16, 13.16, 15.79, 15.79, 15.79, 15.79, 18.42, 18.42, 19.74, 19.74, 19.74, 19.74, 22.37, 23.68, 23.68, 23.68], "GPT-4o": [5.26, 5.26, 7.89, 9.21, 10.53, 11.84, 13.16, 13.16, 13.16, 13.16, 13.16, 13.16, 14.47, 14.47, 14.47, 14.47, 14.47, 15.79, 17.11, 17.11], "Llama3.3 70B": [3.95, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58, 6.58], "Qwen3-Coder 30B": [2.63, 5.26, 5.26, 5.26, 5.26, 5.26, 6.58, 6.58, 6.58, 6.58, 6.58, 7.89, 7.89, 7.89, 7.89, 7.89, 7.89, 9.21, 9.21, 9.21], "Llama3.1 8B": [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0] }
    ,

    // Chart styling configuration
    chartStyles: {
        "Claude 4 Sonnet": {
            borderColor: '#4285f4',
            backgroundColor: 'rgba(66, 133, 244, 0.8)',
            pointStyle: 'circle'
        },
        "GPT-5": {
            borderColor: '#fbbc04',
            backgroundColor: 'rgba(251, 188, 4, 0.8)',
            pointStyle: 'triangle'
        },
        "GPT-4o": {
            borderColor: '#34a853',
            backgroundColor: 'rgba(52, 168, 83, 0.8)',
            pointStyle: 'rect'
        },
        "Llama 3.3 70B": {
            borderColor: '#ea4335',
            backgroundColor: 'rgba(234, 67, 53, 0.8)',
            pointStyle: 'crossRot'
        },
        "Qwen3-Coder 30B": {
            borderColor: '#9333ea',
            backgroundColor: 'rgba(147, 51, 234, 0.8)',
            pointStyle: 'rectRot'
        },
        "Llama 3.1 8B": {
            borderColor: '#a0522d',
            backgroundColor: 'rgba(160, 82, 45, 0.8)',
            pointStyle: 'star'
        }
    },

    // Metadata
    lastUpdated: "October 23, 2025"
};