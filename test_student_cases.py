
import unittest

from models.student import Student
from models.course import Course
from models.assignment import Assignment
from models.submission import Submission
from models.grade import Grade


class TestStudentCases(unittest.TestCase):

    def create_student(self):
        return Student(
            user_id="U001",
            name="Alex",
            email="alex@example.com",
            password="pass123",
            student_id="S001"
        )

    def test_TC_01_student_creation(self):
        student = self.create_student()

        self.assertEqual(student.user_id, "U001")
        self.assertEqual(student.name, "Alex")
        self.assertEqual(student.email, "alex@example.com")
        self.assertEqual(student.student_id, "S001")

    def test_TC_02_student_enrolment(self):
        student = self.create_student()

        course = Course(
            course_id="C001",
            course_name="Python Programming",
            description="Introduction to Python",
            instructor=None
        )

        student.enroll_in_course(course)

        self.assertIn(course, student.courses)
        self.assertIn(student, course.students)

    def test_TC_03_assignment_submission(self):
        student = self.create_student()

        course = Course(
            "C001", "Python Programming",
            "Introduction to Python", None
        )

        assignment = Assignment(
            "A001", "Python Project", "2026-12-10", course
        )

        submission = student.submit_assignment(assignment)

        self.assertIsInstance(submission, Submission)
        self.assertEqual(submission.student, student)
        self.assertEqual(submission.assignment, assignment)
        self.assertIn(submission, student.submissions)

    def test_TC_04_view_student_grades(self):
        student = self.create_student()

        course = Course(
            "C001", "Python Programming",
            "Introduction to Python", None
        )

        assignment = Assignment(
            "A001", "Python Project", "2026-12-10", course
        )

        submission = student.submit_assignment(assignment)

        grade = Grade(
            "G001", 85.5, "Good work!", submission
        )

        grade.record_grade()

        grades = student.view_grades()

        self.assertEqual(len(grades), 1)
        self.assertEqual(grades[0].marks, 85.5)
        self.assertEqual(grades[0].feedback, "Good work!")

    def test_TC_05_view_grades_when_none_exist(self):
        student = self.create_student()

        grades = student.view_grades()

        self.assertEqual(grades, [])


if __name__ == "__main__":
    unittest.main()
