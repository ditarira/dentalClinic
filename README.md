# Dental Clinic Web Application

A web application for a dental clinic built with **Django 5.2** and **SQLite**, featuring a custom `base` app for public-facing clinic pages and Django's built-in admin interface for content and record management.

## Tech Stack

* **Backend:** Python, Django 5.2.7
* **Database:** SQLite (`db.sqlite3`)
* **Frontend:** Django Templates, HTML, CSS

## Project Structure

```text
dentalclinic/
├── dentalclinic/       # Main project configuration (settings, root URLs, ASGI/WSGI)
├── base/               # Core application logic, views, models, and templates
├── db.sqlite3          # SQLite database
└── manage.py           # Django CLI utility

git clone [https://github.com/ditarira/](https://github.com/ditarira/)<your-repo-name>.git
cd dentalclinic

python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

pip install django
python manage.py migrate
python manage.py runserver

