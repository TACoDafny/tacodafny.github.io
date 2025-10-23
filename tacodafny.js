// Populate table from data
function populateTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';
    
    leaderboardData.models.forEach(model => {
        const row = document.createElement('tr');
        row.setAttribute('data-type', model.type);
        
        const rankClass = model.rank <= 3 ? `rank-${model.rank}` : '';
        const badgeClass = model.type === 'proprietary' ? 'badge-proprietary' : 'badge-open';
        const badgeText = model.type === 'proprietary' ? 'Proprietary' : 'Open Weights';
        
        row.innerHTML = `
            <td><span class="rank ${rankClass}">${model.rank}</span></td>
            <td><strong>${model.name}</strong></td>
            <td class="score">${model.verifyAtK20}%</td>
            <td>${model.easy}%</td>
            <td>${model.medium}%</td>
            <td>${model.hard}%</td>
            <td><span class="badge ${badgeClass}">${badgeText}</span></td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Build chart datasets from data
function buildAttemptsDatasets(selectedModels) {
    const datasets = [];
    
    leaderboardData.models.forEach(model => {
        // Only include if selected
        if (!selectedModels || !selectedModels.has(model.name)) {
            return;
        }
        
        const style = leaderboardData.chartStyles[model.name];
        const data = leaderboardData.attemptsData[model.name];
        
        if (data && style) {
            datasets.push({
                label: model.name,
                data: data,
                borderColor: style.borderColor,
                backgroundColor: style.borderColor.replace('rgb', 'rgba').replace(')', ', 0.1)'),
                tension: 0,
                pointRadius: 5,
                pointStyle: style.pointStyle
            });
        }
    });
    
    return datasets;
}

function buildDifficultyDatasets(selectedModels) {
    const datasets = [];
    
    leaderboardData.models.forEach(model => {
        // Only include if selected
        if (!selectedModels || !selectedModels.has(model.name)) {
            return;
        }
        
        const style = leaderboardData.chartStyles[model.name];
        
        if (style) {
            datasets.push({
                label: model.name,
                data: [model.easy, model.medium, model.hard],
                backgroundColor: style.backgroundColor,
                borderColor: style.borderColor,
                borderWidth: 2
            });
        }
    });
    
    return datasets;
}

// Initialize everything
function init() {
    // Populate table
    populateTable();
    
    // Update last updated date
    document.getElementById('lastUpdated').textContent = leaderboardData.lastUpdated;

    // Create model selectors and charts
    createModelSelectors();
    updateCharts();
}

// Track selected models for each chart (default: top 3)
let selectedModelsAttempts = new Set([
    leaderboardData.models[0].name,
    leaderboardData.models[1].name,
    leaderboardData.models[2].name
]);

let selectedModelsDifficulty = new Set([
    leaderboardData.models[0].name,
    leaderboardData.models[1].name,
    leaderboardData.models[2].name
]);

// Create model selector checkboxes
function createModelSelectors() {
    const attemptsSelector = document.getElementById('attemptsModelSelector');
    const difficultySelector = document.getElementById('difficultyModelSelector');
    
    leaderboardData.models.forEach(model => {
        // For attempts chart
        const attemptsCheckbox = createCheckbox(model.name, selectedModelsAttempts.has(model.name), 'attempts');
        attemptsSelector.appendChild(attemptsCheckbox);
        
        // For difficulty chart
        const difficultyCheckbox = createCheckbox(model.name, selectedModelsDifficulty.has(model.name), 'difficulty');
        difficultySelector.appendChild(difficultyCheckbox);
    });
}

function createCheckbox(modelName, checked, chartType) {
    const container = document.createElement('div');
    container.className = 'model-checkbox' + (checked ? ' checked' : '');
    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `${chartType}-${modelName.replace(/\s+/g, '-')}`;
    checkbox.checked = checked;
    checkbox.addEventListener('change', function() {
        if (chartType === 'attempts') {
            if (this.checked) {
                selectedModelsAttempts.add(modelName);
            } else {
                selectedModelsAttempts.delete(modelName);
            }
            container.classList.toggle('checked', this.checked);
            updateAttemptsChart();
        } else {
            if (this.checked) {
                selectedModelsDifficulty.add(modelName);
            } else {
                selectedModelsDifficulty.delete(modelName);
            }
            container.classList.toggle('checked', this.checked);
            updateDifficultyChart();
        }
    });
    
    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = modelName;
    
    container.appendChild(checkbox);
    container.appendChild(label);
    
    return container;
}

let attemptsChart = null;
let difficultyChart = null;

// Update only the attempts chart
function updateAttemptsChart() {
    const attemptsDatasets = buildAttemptsDatasets(selectedModelsAttempts);
    
    const attemptsData = {
        labels: Array.from({length: 20}, (_, i) => i + 1),
        datasets: attemptsDatasets
    };

    if (attemptsChart) {
        attemptsChart.destroy();
    }

    const attemptsCtx = document.getElementById('attemptsChart').getContext('2d');
    attemptsChart = new Chart(attemptsCtx, {
        type: 'line',
        data: attemptsData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'verify@k (Proportion of Tasks Verified)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'k (Number of Attempts Allowed)'
                    }
                }
            }
        }
    });
}

// Update only the difficulty chart
function updateDifficultyChart() {
    const difficultyDatasets = buildDifficultyDatasets(selectedModelsDifficulty);
    
    const difficultyData = {
        labels: ['Easy', 'Medium', 'Hard'],
        datasets: difficultyDatasets
    };

    if (difficultyChart) {
        difficultyChart.destroy();
    }

    const difficultyCtx = document.getElementById('difficultyChart').getContext('2d');
    difficultyChart = new Chart(difficultyCtx, {
        type: 'bar',
        data: difficultyData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'verify@20'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Difficulty'
                    }
                }
            }
        }
    });
}

// Update both charts (used on initial load)
function updateCharts() {
    updateAttemptsChart();
    updateDifficultyChart();
}

// Filter table function
function filterTable(filter) {
    const rows = document.querySelectorAll('#tableBody tr');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    rows.forEach(row => {
        if (filter === 'all') {
            row.style.display = '';
        } else {
            if (row.dataset.type === filter) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    });
}

// Run when page loads
window.addEventListener('DOMContentLoaded', init);