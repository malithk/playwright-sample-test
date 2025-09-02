const fs = require('fs');
const csv = require('csv-parser');

class CSVReader {
    static async readCSV(filePath) {
        return new Promise((resolve, reject) => {
            const results = [];
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (data) => results.push(data))
                .on('end', () => {
                    console.log(`📖 Read ${results.length} records from CSV`);
                    resolve(results);
                })
                .on('error', (error) => reject(error));
        });
    }
}

module.exports = CSVReader;