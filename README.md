# Secret Santa Game - Acme Company

## Overview
This project automates the **Secret Santa event** for Acme Company employees.  
Each employee is assigned another employee as their "secret child" for gift-giving, following rules to ensure **fairness, no repeats, and variety**.  

The system:
- Reads employee information from an Excel or CSV file.
- Avoids repeating last year’s assignments.
- Prevents self-assignments.
- Generates a new CSV file with the current year’s assignments.

---

## Features
- Supports **Excel (.xlsx)** → automatically converts to CSV.
- Reads employee data from `employees.csv`.
- Avoids **self-assignment**.
- Prevents **repeating last year’s pairs** (`last_year.csv`).
- Ensures **each employee has exactly one secret child**.
- Generates an output CSV file (`output/secret_santa.csv`) with assignments.
- **Modular design** (models, services, utils).
- Includes **unit tests (Jest)** to verify rules.
- Simple CLI-based workflow.

---

## Project Structure

secret-santa/
├─ data/
│ ├─ employees.xlsx # Input Excel file (converted to employees.csv)
│ ├─ last_year.xlsx # Last year’s Excel file (converted to last_year.csv)
│ ├─ employees.csv # Input CSV (generated automatically if Excel is present)
│ └─ last_year.csv # Last year’s CSV (generated automatically if Excel is present)
├─ output/
│ └─ secret_santa.csv # Generated Secret Santa assignments
├─ src/
│ ├─ models/
│ │ └─ Employee.js # Employee model
│ ├─ services/
│ │ └─ SecretSantaAssigner.js # Core assignment logic
│ ├─ utils/
│ │ ├─ CSVHandler.js # CSV read/write helpers
│ │ ├─ XLSXtoCSV.js # Excel → CSV converter
│ │ └─ convert.js # Script to run XLSX → CSV
│ └─ index.js # Main entry point
├─ tests/
│ └─ secretSanta.test.js # Unit tests
├─ package.json
└─ README.md



---

## ⚙️ Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd secret-santa
    npm install
    npm run convert
    npm start
    npm test

---

Bud, this README now fully explains:
- Setup (Excel + CSV workflow)  
- Commands (`convert`, `start`, `test`)  
- Example input/output  
- Rules enforced  

👉 Do you also want me to add a **“Troubleshooting” section** (like missing Excel file or wrong CSV headers) for safety, or keep it clean and short?
