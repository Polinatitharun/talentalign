from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('trainee', 'Trainee'),
        ('ta', 'TA'),
        ('manager', 'Manager'),
        ('hr', 'HR'),
        ('admin', 'Admin'),
    )

    role = models.CharField(max_length=20, choices=ROLE_CHOICES)




# models.py - Job Model
from django.db import models
from django.contrib.auth import get_user_model
import json

User = get_user_model()

class Job(models.Model):
    STATUS_CHOICES = [
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('filled', 'Filled'),
        ('expired', 'Expired')
    ]
    
    title = models.CharField(max_length=200)
    department = models.CharField(max_length=100)
    location = models.JSONField()  # Store as JSON array
    openings = models.IntegerField(default=1)
    filled = models.IntegerField(default=0)
    matches = models.IntegerField(default=0)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='active')
    description = models.TextField()
    requirements = models.TextField()
    techSkills = models.JSONField(default=list)  # Store as JSON array
    softSkills = models.JSONField(default=list)  # Store as JSON array
    salary = models.CharField(max_length=100, blank=True, null=True)
    postedDate = models.DateField(auto_now_add=True)
    expiryDate = models.DateField(null=True, blank=True)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='created_jobs')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.title} - {self.department}"
    
    class Meta:
        ordering = ['-created_at']
    
    @property
    def is_active(self):
        return self.status == 'active'
    
    @property
    def available_openings(self):
        return self.openings - self.filled