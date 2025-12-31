from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'email',
            'role',
            'is_active',
            'date_joined'
        ]


class AddUserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            role=validated_data['role'],
            is_active=True
        )
        return user


class EditUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['email', 'role']


class ResetPasswordSerializer(serializers.Serializer):
    password = serializers.CharField(min_length=6)


class ExcelUserRowSerializer(serializers.Serializer):
    username = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField()
    role = serializers.ChoiceField(
        choices=['trainee', 'ta', 'manager', 'hr', 'admin']
    )





# serializers.py - Job Serializer
from rest_framework import serializers
from .models import Job
from django.contrib.auth import get_user_model

User = get_user_model()

class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = [
            'id',
            'title',
            'department',
            'location',
            'openings',
            'filled',
            'matches',
            'status',
            'description',
            'requirements',
            'techSkills',
            'softSkills',
            'salary',
            'postedDate',
            'expiryDate',
            'created_by',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'created_by']
    
    def create(self, validated_data):
        # Set the created_by user from request
        request = self.context.get('request')
        if request and hasattr(request, 'user'):
            validated_data['created_by'] = request.user
        
        # Ensure location, techSkills, and softSkills are lists
        for field in ['location', 'techSkills', 'softSkills']:
            if field in validated_data and not isinstance(validated_data[field], list):
                if isinstance(validated_data[field], str):
                    validated_data[field] = [item.strip() for item in validated_data[field].split(',') if item.strip()]
                else:
                    validated_data[field] = []
        
        return super().create(validated_data)
    
    def update(self, instance, validated_data):
        # Ensure location, techSkills, and softSkills are lists
        for field in ['location', 'techSkills', 'softSkills']:
            if field in validated_data and not isinstance(validated_data[field], list):
                if isinstance(validated_data[field], str):
                    validated_data[field] = [item.strip() for item in validated_data[field].split(',') if item.strip()]
        
        return super().update(instance, validated_data)