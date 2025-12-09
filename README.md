# Campaign Dashboard

A full-stack project built with Django (backend) and React (frontend) for managing marketing campaigns.  

## Features

- Add, edit, and view campaigns
- Dashboard showing budget vs cost spent
- Pie charts for budget allocation
- Client management

## Tech Stack

- Backend: Django, Django REST Framework
- Frontend: React, Axios, Chart.js
- Database: SQLite (development)

## Setup

1. Clone the repository:
```bash
git clone https://github.com/banumariwan/campaign-dashboard.git
Backend setup:

bash
Copy code
cd campaign_dashboard
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
Frontend setup:

bash
Copy code
cd frontend
npm install
npm start
Now you can access the frontend at http://localhost:3000 and the backend at http://localhost:8000/api/.

yaml
Copy code

---

### **Step 2: Add and commit README**
```powershell
git add README.md
git commit -m "Add README"
git push origin main
