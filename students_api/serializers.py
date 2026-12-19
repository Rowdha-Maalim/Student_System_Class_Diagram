from rest_framework import serializers
from .models import StudentRecord


class StudentSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentRecord
        fields = ['id', 'student_id', 'name', 'email']