# Student Management System

## About the Project

The Student Management System is a Python-based project developed from a UML Student Class Diagram. It demonstrates how students and instructors interact with courses and how student information can be managed through a web interface.

The project consists of three main parts:

1. **Python Class Implementation:** Uses object-oriented programming to represent students, instructors, courses and other related classes.
2. **Student API:** Uses Django REST Framework to manage student records through HTTP requests.
3. **Student Management GUI:** Uses HTML, CSS and JavaScript to provide a user-friendly interface connected to the API.

## Features

### Python Class Implementation
- Create student and instructor objects.
- Create courses and enrol students.
- Create assignments and submit work.
- Record grades and feedback.
- Add course materials and announcements.
- Prevent duplicate enrolments and assignment submissions.

### Student API
- Retrieve student records using GET.
- Add student records using POST.
- Update student information using PUT.
- Delete student records using DELETE.
- Validate input and handle errors.

### Student Management GUI
- Display student records.
- Add new students.
- Search for students.
- Edit student information.
- Delete student records.
- Display the total number of students.

## Technologies Used

- Python 3.12
- Django
- Django REST Framework
- HTML
- CSS
- JavaScript
- SQLite
- Visual Studio Code
- diagrams.net (UML class diagram)
- Git and GitHub

## Project Structure

- `models/` contains the original Python class files.
- `Design/` contains the UML class diagram.
- `GUI/` contains the frontend files (`index.html`, `style.css` and `script.js`).
- `student_api/` contains the Django project settings and URL configuration.
- `students_api/` contains the API models, serializers, views, URLs and tests.
- `manage.py` is used to run the Django application.
- `main.py` runs the original Python class implementation.
- `requirements.txt` lists the Python dependencies.
- `REPORTS/` contains the API assignment report.
- `README.md` provides information about the project.

## Installation and Setup

1. Install Python 3.12.
2. Download or clone the project repository from GitHub.
3. Open the project folder in Visual Studio Code.
4. Open the terminal in the project folder.
5. Create a virtual environment:

```bash
python -m venv venv
```

6. Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

7. Install the required packages:

```bash
pip install -r requirements.txt
```

8. Apply database migrations:

```bash
python manage.py migrate
```

## How to Run the Application

Start the Django development server:

```bash
python manage.py runserver
```

Open the following address in your browser:

```text
http://127.0.0.1:8000/
```

The Student Management GUI will open.

## API Endpoint

The student API endpoint is:

```text
http://127.0.0.1:8000/api/students/
```

The API supports the following HTTP methods:

| Method | Purpose |
|---|---|
| GET | Retrieve student records |
| POST | Add a new student |
| PUT | Update an existing student |
| DELETE | Delete a student record |

## Object-Oriented Programming Concepts

- **Classes and objects:** Each part of the original system is represented by a class.
- **Inheritance:** Student and Instructor inherit from User.
- **Encapsulation:** Classes contain their own data and methods.
- **Methods:** Actions such as enrolling, submitting and grading are implemented as methods.
- **Relationships:** Classes are connected, for example, a course contains students and assignments.

## Testing

The project was tested at different stages:

- Python class tests checked validation and duplicate operations.
- API tests checked retrieving, adding, updating and deleting student records.
- Error-handling tests checked invalid and duplicate information.
- GUI tests checked adding, searching, editing and deleting student records through the interface.

## Purpose

The purpose of this project is to apply software engineering concepts by transforming a UML class diagram into a working application. It also provides practical experience with object-oriented programming, API development, database operations, frontend development, testing and GitHub version control.