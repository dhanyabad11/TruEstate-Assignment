# Dataset Setup

The full dataset (`truestate_assignment_dataset.csv` with 1M records) is not included in the repository due to GitHub file size limits.

## To Run with Full Dataset:

1. Download the dataset from: [Google Drive Link]
2. Place it in the project root as `truestate_assignment_dataset.csv`
3. Copy to backend data folder:
   ```bash
   cp truestate_assignment_dataset.csv backend/data/sales_data.csv
   ```

## Sample Data

A sample dataset with 100 records is included at `backend/data/sample_data.csv` for testing purposes.

To use the sample data, rename it:
```bash
cp backend/data/sample_data.csv backend/data/sales_data.csv
```

## Running the Backend

For full dataset (1M records):
```bash
cd backend
node --max-old-space-size=4096 src/index.js
```

For sample data:
```bash
cd backend
npm start
```
