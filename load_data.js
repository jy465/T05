// Updated loadCSV function to use the new DATA_LOADERS from shared_constants.js
import { DATA_LOADERS } from './shared_constants.js';

// Function to load CSV data
function loadCSV(url) {
    return new Promise((resolve, reject) => {
        DATA_LOADERS.loadCSV(url)
            .then(data => {
                // Custom mapping for the line chart CSV
                if (url.includes('Ex5_ARE_Spot_Prices.csv')) {
                    const coercedData = data.map(d => ({
                        date: d["Year"],
                        price: +d["Average Price (notTas-Snowy)"]
                    }));
                    resolve(coercedData);
                } else {
                    // Default: return as-is
                    resolve(data);
                }
            })
            .catch(error => reject(error));
    });
}

const dataFiles = [
    'data/Ex5_ARE_Spot_Prices.csv',
    'data/Ex5_TV_energy_55inchtv_byScreenType.csv',
    'data/Ex5_TV_energy_Allsizes_byScreenType.csv',
    'data/Ex5_TV_energy.csv'
];

function loadAllData() {
    return Promise.all(dataFiles.map(file => loadCSV(file)));
}

// Export the loader function
export { loadCSV, loadAllData };