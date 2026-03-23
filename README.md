# Balakrishna Bala — Portfolio Website

A modern, professional portfolio built with **Python Django**, Bootstrap 5, and vanilla JavaScript.

---

## Quick Start

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Run migrations
python manage.py migrate

# 3. Load sample data
python manage.py loaddata portfolio/fixtures/initial_data.json

# 4. Create superuser (if not already done)
python manage.py createsuperuser

# 5. Start development server
python manage.py runserver
```

Visit: http://127.0.0.1:8000  
Admin: http://127.0.0.1:8000/admin  
Admin credentials: `admin` / `admin123`

---

## Customization

- **Profile photo**: Place `profile.jpg` in `static/images/`
- **Resume**: Place `Balakrishna_Bala_Resume.pdf` in `media/resume/`
- **Social links**: Update URLs in `templates/base.html`
- **Email**: Update `CONTACT_EMAIL` in `bala_portfolio/settings.py`
- **Content**: Use the Django Admin panel at `/admin`

---

## Deployment (Production)

1. Set `DEBUG = False` in settings.py
2. Set a strong `SECRET_KEY`
3. Run `python manage.py collectstatic`
4. Use **gunicorn** + **nginx** or deploy to **Railway / Render / Heroku**

```bash
# Collect static files
python manage.py collectstatic

# Run with gunicorn
gunicorn bala_portfolio.wsgi:application --bind 0.0.0.0:8000
```

---

## Tech Stack

- **Backend**: Python 3.12, Django 5.x
- **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript
- **Database**: SQLite (dev) / PostgreSQL (prod)
- **Fonts**: Google Fonts (Poppins + Inter)
- **Icons**: Font Awesome 6, Devicons
