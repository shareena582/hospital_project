from django.contrib.auth.models import AbstractUser
from django.db import models
from django.conf import settings

class User(AbstractUser):
    ROLE_CHOICES = (
        ('doctor','Doctor'),
        ('patient','Patient'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)

class Appointment(models.Model):
    STATUS_CHOICES = (
        ('pending','Pending'),
        ('completed','Completed'),
    )
    patient = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE,related_name='patient_appointments')
    doctor = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE,related_name='doctor_appointments')
    date = models.DateField()
    time = models.TimeField()
    description = models.TextField()
    status = models.CharField(max_length=10,choices=STATUS_CHOICES,default='pending')

    def __str__(self):
        return f"{self.patient} -> {self.doctor} on {self.date}"