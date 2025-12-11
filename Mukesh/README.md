# Django E-Commerce Store

A basic e-commerce website built with Django, HTML, and CSS.

## Features

- Product listing with categories
- Product detail pages
- Category filtering
- Responsive design
- Modern UI with CSS styling

## Setup Instructions

1. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   ```

2. **Activate the virtual environment:**
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

5. **Create a superuser (optional, for admin access):**
   ```bash
   python manage.py createsuperuser
   ```

6. **Run the development server:**
   ```bash
   python manage.py runserver
   ```

7. **Access the site:**
   - Main site: http://127.0.0.1:8000/
   - Admin panel: http://127.0.0.1:8000/admin/

## Adding Products

1. Go to the admin panel at http://127.0.0.1:8000/admin/
2. Log in with your superuser credentials
3. Add categories and products through the admin interface

## Project Structure

```
ecommerce_project/
├── ecommerce_project/     # Main project settings
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── store/                  # Main app
│   ├── models.py          # Product and Category models
│   ├── views.py           # View functions
│   ├── urls.py            # URL routing
│   ├── admin.py           # Admin configuration
│   └── templates/         # HTML templates
├── static/                # Static files (CSS, images)
│   └── css/
│       └── style.css
└── manage.py             # Django management script
```

## Technologies Used

- Django 4.2+
- HTML5
- CSS3
- SQLite (default database)

