fetch('data/result.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Could not load result.json');
        }
        return response.json();
    })
    .then(data => {

        // Convert JSON object into arrays for Chart.js
        const years = Object.keys(data);
        const scores = years.map(year => data[year].score);
        const num_parameters = years.map(year => data[year].n_params);
        const statuses = years.map(year => data[year].status);

        // Get the latest year
        const latestYear = years[years.length - 1];

        // Get the latest score and status
        const latestScore = data[latestYear].score;
        const latestStatus = data[latestYear].status.trim();

        // Update the score card
        document.getElementById('latest-year').textContent =
            'Tahun: ' + latestYear;

        document.getElementById('latest-score').textContent =
            latestScore;

        document.getElementById('latest-status').textContent =
        
            latestStatus;

        // Create water quality score chart
        const ctx = document 
            .getElementById('waterQualityChart')
            .getContext('2d');
        
        new Chart(ctx, {
            type: 'line',

            data: {
                labels: years,

                datasets: [{
                    label: 'STORET Index',
                    data: scores,
                    borderColor: '#1976d2',
                    backgroundColor: 'rgba(25, 118, 210, 0.15)',
                    borderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    tension: 0.2,
                    fill: false
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                    // plot title:
                    title: {
                        display: true,
                        text: 'Nilai Tahunan Indeks STORET '
                    },

                    // Hovering text messages:
                    tooltip: {
                        callbacks: {
                            afterLabel: function(context) {
                                const year = context.label;
                                return [
                                    'Status: ' + data[year].status.trim(),
                                    'Jumlah parameter: ' + data[year].n_params 
                                ];
                            }
                        }
                    },

                    // plot legend setting:
                    legend: {
                        display: true,
                        position: 'bottom',

                        labels: {
                            generateLabels: function(chart) {

                                const originalLabels =
                                    Chart.defaults.plugins.legend.labels.generateLabels(chart);

                                const referenceLabels = [
                                    {
                                        text: 'Kelas A: 0',
                                        fillStyle: 'rgba(17, 164, 227, 0.5)',
                                        strokeStyle: 'rgba(17, 164, 227, 0.5)',
                                        lineWidth: 0,
                                        lineDash: [6, 4],
                                        datasetIndex: -1
                                    },
                                    {
                                        text: 'Kelas B: -1 s/d -10',
                                        fillStyle: 'rgba(102, 187, 106, 0.5)',
                                        strokeStyle: 'rgba(102, 187, 106, 0.5)',
                                        lineWidth: 0,
                                        lineDash: [6, 4],
                                        datasetIndex: -1
                                    },
                                    {
                                        text: 'Kelas C: -11 s/d -30',
                                        fillStyle: 'rgba(255, 152, 0, 0.5)',
                                        strokeStyle: 'rgba(255, 152, 0, 0.5)',
                                        lineWidth: 0,
                                        lineDash: [6, 4],
                                        datasetIndex: -1
                                    },
                                    {
                                        text: 'Kelas D: ≤ -31',
                                        fillStyle: 'rgba(211, 47, 47, 0.5)',
                                        strokeStyle: 'rgba(211, 47, 47, 0.5)',
                                        lineWidth: 0,
                                        lineDash: [6, 4],
                                        datasetIndex: -1
                                    }
                                ];

                                return [...originalLabels, ...referenceLabels];
                            }
                        }
                    },


                    // Horizontal reference lines:
                    annotation: {
                        annotations: {
                            classA: {
                                type: 'box',
                                yMin: 0,
                                yMax: 50,
                                backgroundColor: 'rgba(17, 164, 227, 0.5)',
                                borderWidth: 0
                            },
                            classB: {
                                type: 'box',
                                yMin: -10,
                                yMax: -0.5,
                                backgroundColor: 'rgba(102, 187, 106, 0.5)',
                                borderWidth: 0
                            },
                            classC: {
                                type: 'box',
                                yMin: -30,
                                yMax: -10,
                                backgroundColor: 'rgba(255, 152, 0, 0.5)',
                                borderWidth: 0
                            },
                            classD: {
                                type: 'box',
                                yMin: -300,
                                yMax: -30,
                                backgroundColor: 'rgba(211, 47, 47, 0.25)',
                                borderWidth: 0
                            }
                        }
                    },
                    //annotation: {
                    //    annotations: {
                    //        classA: {
                    //            type: 'line',
                    //            yMin: 0,
                    //            yMax: 0,
                    //            borderColor: '#2e7d32',
                    //            borderWidth: 2,
                    //            borderDash: [6, 4],
                    //            label: {
                    //                display: false,
                    //                content: 'Class A: 0',
                    //                position: 'start'
                    //            }
                    //        },
                    //
                    //        classB: {
                    //            type: 'line',
                    //            yMin: -10,
                    //            yMax: -10,
                    //            borderColor: '#66bb6a',
                    //            borderWidth: 2,
                    //            borderDash: [6, 4],
                    //            label: {
                    //                display: false,
                    //                content: 'Class B: -10',
                    //                position: 'start'
                    //            }
                    //        },
                    //
                    //        classC: {
                    //            type: 'line',
                    //            yMin: -30,
                    //            yMax: -30,
                    //            borderColor: '#ff9800',
                    //            borderWidth: 2,
                    //            borderDash: [6, 4],
                    //            label: {
                    //                display: false,
                    //                content: 'Class C: -30',
                    //                position: 'start'
                    //            }
                    //        },
                    //
                    //        classD: {
                    //            type: 'line',
                    //            yMin: -31,
                    //            yMax: -31,
                    //            borderColor: '#d32f2f',
                    //            borderWidth: 2,
                    //            borderDash: [6, 4],
                    //            label: {
                    //                display: false,
                    //                content: 'Class D: ≤ -31',
                    //                position: 'start'
                    //            }
                    //        }
                    //    }
                    //}
                },
                
                // Axis labels
                scales: {
                    y: {
                        title: {
                            display: true,
                            text: 'Skor Indeks'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Tahun'
                        }
                    }
                }   
            }
        });
    })
    .catch(error => {
        console.error('Error:', error)
    });