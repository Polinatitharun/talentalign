import pandas as pd
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.contrib.auth import get_user_model

from rest_framework_simplejwt.views import TokenObtainPairView
from .tokens import CustomTokenObtainPairSerializer

from .serializers import (
    UserSerializer,
    AddUserSerializer,
    EditUserSerializer,
    ResetPasswordSerializer,
)

User = get_user_model()


# 🔐 LOGIN
class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


# 👤 ADD SINGLE USER
class AddUserView(APIView):
    # permission_classes = [IsAuthenticated]

    def post(self, request):
        # if request.user.role != 'admin':
        #     return Response({"error": "Permission denied"}, status=403)

        serializer = AddUserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User created"}, status=201)

        return Response(serializer.errors, status=400)


# 📁 BULK EXCEL UPLOAD
class UploadAddExcelView(APIView):
    # permission_classes = [IsAuthenticated]

    def post(self, request):
        # if request.user.role != 'admin':
        #     return Response({"error": "Only admin allowed"}, status=403)

        file = request.FILES.get("file")
        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        df = pd.read_excel(file)
        created_users = []

        for _, row in df.iterrows():
            if User.objects.filter(username=row['username']).exists():
                continue

            User.objects.create_user(
                username=row['username'],
                email=row['email'],
                password=row['password'],
                role=row['role'],
                is_active=True
            )
            created_users.append(row['username'])

        return Response({"created_users": created_users}, status=201)


# 👁️ LIST USERS
class UserListView(APIView):
    # permission_classes = [IsAuthenticated]

    def get(self, request):
        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)


# ✏️ EDIT USER
class EditUserView(APIView):
    # permission_classes = [IsAuthenticated]

    def put(self, request, user_id):
        user = User.objects.get(id=user_id)
        serializer = EditUserSerializer(user, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User updated"})

        return Response(serializer.errors, status=400)


# 🔁 ACTIVATE / DEACTIVATE USER
class ToggleUserStatusView(APIView):
    # permission_classes = [IsAuthenticated]

    def patch(self, request, user_id):
        user = User.objects.get(id=user_id)
        user.is_active = not user.is_active
        user.save()
        return Response({"status": "updated"})


# ❌ DELETE USER
class DeleteUserView(APIView):
    # permission_classes = [IsAuthenticated]

    def delete(self, request, user_id):
        User.objects.filter(id=user_id).delete()
        return Response({"message": "User deleted"})


# 🔐 RESET PASSWORD
class ResetPasswordView(APIView):
    # permission_classes = [IsAuthenticated]

    def post(self, request, user_id):
        serializer = ResetPasswordSerializer(data=request.data)

        if serializer.is_valid():
            user = User.objects.get(id=user_id)
            user.set_password(serializer.validated_data['password'])
            user.save()
            return Response({"message": "Password reset successful"})

        return Response(serializer.errors, status=400)



class UploadBulkDeleteUsersView(APIView):
    # permission_classes = [IsAuthenticated]

    def post(self, request):
        file = request.FILES.get("file")
        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        df = pd.read_excel(file)

        deleted_users = []

        for _, row in df.iterrows():
            try:
                user = User.objects.get(username=row["username"])
                user.delete()
                deleted_users.append(row["username"])
            except User.DoesNotExist:
                continue

        return Response({
            "deleted_users": deleted_users
        }, status=200)



class UploadBulkActivateUsersView(APIView):
    # permission_classes = [IsAuthenticated]

    def post(self, request):
        file = request.FILES.get("file")
        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        df = pd.read_excel(file)

        activated_users = []

        for _, row in df.iterrows():
            try:
                user = User.objects.get(username=row["username"])
                user.is_active = True
                user.save()
                activated_users.append(row["username"])
            except User.DoesNotExist:
                continue

        return Response({
            "activated_users": activated_users
        }, status=200)



class UploadBulkDeactivateUsersView(APIView):
    # permission_classes = [IsAuthenticated]

    def post(self, request):
        file = request.FILES.get("file")
        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        df = pd.read_excel(file)

        deactivated_users = []

        for _, row in df.iterrows():
            try:
                user = User.objects.get(username=row["username"])
                user.is_active = False
                user.save()
                deactivated_users.append(row["username"])
            except User.DoesNotExist:
                continue

        return Response({
            "deactivated_users": deactivated_users
        }, status=200)



# views.py - Job Management Views
import pandas as pd
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from django.http import HttpResponse
import json
from datetime import datetime
from django.core.exceptions import ValidationError

from .models import Job
from .serializers import JobSerializer

class JobListView(APIView):
    # permission_classes = [IsAuthenticated]
    
    def get(self, request):
        jobs = Job.objects.all()
        serializer = JobSerializer(jobs, many=True)
        return Response(serializer.data)
    
    def post(self, request):
        serializer = JobSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class JobDetailView(APIView):
    # permission_classes = [IsAuthenticated]
    
    def get_object(self, pk):
        try:
            return Job.objects.get(pk=pk)
        except Job.DoesNotExist:
            return None
    
    def get(self, request, pk):
        job = self.get_object(pk)
        if job:
            serializer = JobSerializer(job)
            return Response(serializer.data)
        return Response({"error": "Job not found"}, status=status.HTTP_404_NOT_FOUND)
    
    def put(self, request, pk):
        job = self.get_object(pk)
        if job:
            serializer = JobSerializer(job, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        return Response({"error": "Job not found"}, status=status.HTTP_404_NOT_FOUND)
    
    def delete(self, request, pk):
        job = self.get_object(pk)
        if job:
            job.delete()
            return Response({"message": "Job deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
        return Response({"error": "Job not found"}, status=status.HTTP_404_NOT_FOUND)

class ToggleJobStatusView(APIView):
    # permission_classes = [IsAuthenticated]
    
    def patch(self, request, pk):
        try:
            job = Job.objects.get(pk=pk)
            job.status = 'inactive' if job.status == 'active' else 'active'
            job.save()
            serializer = JobSerializer(job)
            return Response(serializer.data)
        except Job.DoesNotExist:
            return Response({"error": "Job not found"}, status=status.HTTP_404_NOT_FOUND)

# class UploadExcelView(APIView):
#     # permission_classes = [IsAuthenticated]
    
#     def post(self, request):
#         file = request.FILES.get('file')
#         if not file:
#             return Response({"error": "No file uploaded"}, status=status.HTTP_400_BAD_REQUEST)
        
#         try:
#             # Read Excel file
#             df = pd.read_excel(file)
#             created_jobs = []
#             errors = []
            
#             # Process each row
#             for index, row in df.iterrows():
#                 try:
#                     # Parse location (comma-separated string to list)
#                     location_str = str(row.get('Location', ''))
#                     locations = [loc.strip() for loc in location_str.split(',') if loc.strip()]
                    
#                     # Parse skills (comma-separated strings to lists)
#                     tech_skills_str = str(row.get('Tech Skills', ''))
#                     tech_skills = [skill.strip() for skill in tech_skills_str.split(',') if skill.strip()]
                    
#                     soft_skills_str = str(row.get('Soft Skills', ''))
#                     soft_skills = [skill.strip() for skill in soft_skills_str.split(',') if skill.strip()]
                    
#                     # Create job data dictionary
#                     job_data = {
#                         'title': str(row.get('Title', '')).strip(),
#                         'department': str(row.get('Department', '')).strip(),
#                         'location': locations,
#                         'openings': int(row.get('Openings', 1)),
#                         'requirements': str(row.get('Requirements', '')).strip(),
#                         'techSkills': tech_skills,
#                         'softSkills': soft_skills,
#                         'description': str(row.get('Description', '')).strip(),
#                         'expiryDate': str(row.get('Expiry Date', '')).strip(),
#                         'status': 'active',
#                         'filled': 0,
#                         'matches': 0,
#                         'postedDate': datetime.now().strftime('%Y-%m-%d')
#                     }
                    
#                     # Validate and create job
#                     serializer = JobSerializer(data=job_data)
#                     if serializer.is_valid():
#                         job = serializer.save()
#                         created_jobs.append(job.title)
#                     else:
#                         errors.append(f"Row {index + 2}: {serializer.errors}")
                        
#                 except Exception as e:
#                     errors.append(f"Row {index + 2}: {str(e)}")
            
#             response_data = {
#                 "message": f"Successfully processed {len(created_jobs)} jobs",
#                 "created_jobs": created_jobs
#             }
            
#             if errors:
#                 response_data["errors"] = errors[:10]  # Show first 10 errors
            
#             return Response(response_data, status=status.HTTP_201_CREATED)
            
#         except Exception as e:
#             return Response({"error": f"Error processing file: {str(e)}"}, 
#                           status=status.HTTP_400_BAD_REQUEST)


class UploadExcelView(APIView):
    # permission_classes = [IsAuthenticated]
    
    def post(self, request):
        file = request.FILES.get('excel_file')  # Changed from 'file' to 'excel_file'
        if not file:
            return Response({"error": "No file uploaded"}, status=status.HTTP_400_BAD_REQUEST)
        
        # Check file extension
        if not file.name.endswith(('.xlsx', '.xls', '.csv')):
            return Response({"error": "Invalid file type. Please upload Excel files (.xlsx, .xls, .csv)"}, 
                          status=status.HTTP_400_BAD_REQUEST)
        
        try:
            # Read Excel file
            df = pd.read_excel(file)
            created_jobs = []
            errors = []
            
            # Required columns
            required_columns = [
                'Title', 'Department', 'Location', 'Openings', 
                'Requirements', 'Tech Skills', 'Soft Skills', 
                'Description', 'Expiry Date'
            ]
            
            # Check if all required columns exist
            missing_columns = [col for col in required_columns if col not in df.columns]
            if missing_columns:
                return Response({
                    "error": f"Missing required columns in Excel: {', '.join(missing_columns)}",
                    "expected_columns": required_columns,
                    "found_columns": list(df.columns)
                }, status=status.HTTP_400_BAD_REQUEST)
            
            # Process each row
            for index, row in df.iterrows():
                try:
                    # Skip empty rows
                    if pd.isna(row.get('Title')):
                        continue
                    
                    # Parse location (comma-separated string to list)
                    location_str = str(row.get('Location', ''))
                    locations = [loc.strip() for loc in location_str.split(',') if loc.strip()]
                    
                    # Parse skills (comma-separated strings to lists)
                    tech_skills_str = str(row.get('Tech Skills', ''))
                    tech_skills = [skill.strip() for skill in tech_skills_str.split(',') if skill.strip()]
                    
                    soft_skills_str = str(row.get('Soft Skills', ''))
                    soft_skills = [skill.strip() for skill in soft_skills_str.split(',') if skill.strip()]
                    
                    # Convert openings to integer
                    openings = row.get('Openings', 1)
                    try:
                        openings = int(openings)
                    except (ValueError, TypeError):
                        openings = 1
                    
                    # Handle expiry date
                    expiry_date = row.get('Expiry Date', '')
                    if pd.isna(expiry_date):
                        expiry_date = ''
                    else:
                        # Convert to string if it's a date/datetime
                        if isinstance(expiry_date, (pd.Timestamp, datetime)):
                            expiry_date = expiry_date.strftime('%Y-%m-%d')
                        else:
                            expiry_date = str(expiry_date).strip()
                    
                    # Create job data dictionary
                    job_data = {
                        'title': str(row.get('Title', '')).strip(),
                        'department': str(row.get('Department', '')).strip(),
                        'location': locations,
                        'openings': openings,
                        'requirements': str(row.get('Requirements', '')).strip(),
                        'techSkills': tech_skills,
                        'softSkills': soft_skills,
                        'description': str(row.get('Description', '')).strip(),
                        'expiryDate': expiry_date,
                        'status': 'active',
                        'filled': 0,
                        'matches': 0,
                        'postedDate': datetime.now().strftime('%Y-%m-%d')
                    }
                    
                    # Validate and create job
                    serializer = JobSerializer(data=job_data)
                    if serializer.is_valid():
                        job = serializer.save()
                        created_jobs.append(job.title)
                    else:
                        errors.append(f"Row {index + 2}: {serializer.errors}")
                        
                except Exception as e:
                    errors.append(f"Row {index + 2}: {str(e)}")
            
            response_data = {
                "message": f"Successfully processed {len(created_jobs)} jobs",
                "created_jobs": len(created_jobs),
                "job_titles": created_jobs
            }
            
            if errors:
                response_data["errors"] = errors[:10]  # Show first 10 errors
            
            return Response(response_data, status=status.HTTP_201_CREATED)
            
        except Exception as e:
            return Response({"error": f"Error processing file: {str(e)}"}, 
                          status=status.HTTP_400_BAD_REQUEST)
from rest_framework.parsers import MultiPartParser, FormParser
class UploadWordView(APIView):
    # permission_classes = [IsAuthenticated]
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request):
        # For Word document processing, you might need to install python-docx
        # pip install python-docx
        from docx import Document
        
        file = request.FILES.get('wordFile')
        if not file:
            return Response({"error": "No file uploaded"}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            # Read Word document
            doc = Document(file)
            
            # Extract text from document
            full_text = []
            for para in doc.paragraphs:
                full_text.append(para.text)
            
            # Parse the document content
            # This is a simple parser - you might need to adjust based on your template
            content = '\n'.join(full_text)
            created_jobs = []
            
            # Simple parsing logic - adjust based on your Word template structure
            # Example format:
            # Job Title: Frontend Developer
            # Department: Technology
            # Locations: Hyderabad, Bangalore
            # ...
            
            job_data = self.parse_word_content(content)
            if job_data:
                serializer = JobSerializer(data=job_data)
                if serializer.is_valid():
                    job = serializer.save()
                    created_jobs.append(job.title)
                    return Response({
                        "message": "Job created successfully from Word document",
                        "created_jobs": created_jobs
                    }, status=status.HTTP_201_CREATED)
                else:
                    return Response({"error": serializer.errors}, 
                                  status=status.HTTP_400_BAD_REQUEST)
            else:
                return Response({"error": "Could not parse Word document"}, 
                              status=status.HTTP_400_BAD_REQUEST)
                
        except Exception as e:
            return Response({"error": f"Error processing Word document: {str(e)}"}, 
                          status=status.HTTP_400_BAD_REQUEST)
    
    def parse_word_content(self, content):
        # Implement your parsing logic here
        # This is a basic example
        lines = content.split('\n')
        job_data = {}
        
        for line in lines:
            if ':' in line:
                key, value = line.split(':', 1)
                key = key.strip().lower()
                value = value.strip()
                
                if 'job title' in key:
                    job_data['title'] = value
                elif 'department' in key:
                    job_data['department'] = value
                elif 'location' in key:
                    job_data['location'] = [loc.strip() for loc in value.split(',')]
                elif 'openings' in key:
                    job_data['openings'] = int(value) if value.isdigit() else 1
                elif 'requirements' in key:
                    job_data['requirements'] = value
                elif 'tech' in key and 'skill' in key:
                    job_data['techSkills'] = [skill.strip() for skill in value.split(',')]
                elif 'soft' in key and 'skill' in key:
                    job_data['softSkills'] = [skill.strip() for skill in value.split(',')]
                elif 'description' in key:
                    job_data['description'] = value
                elif 'expiry' in key or 'deadline' in key:
                    job_data['expiryDate'] = value
        
        # Add default values
        job_data.update({
            'status': 'active',
            'filled': 0,
            'matches': 0,
            'postedDate': datetime.now().strftime('%Y-%m-%d')
        })
        
        return job_data

class DownloadExcelTemplateView(APIView):
    # permission_classes = [IsAuthenticated]
    
    def get(self, request):
        import io
        from openpyxl import Workbook
        
        # Create a new workbook
        wb = Workbook()
        ws = wb.active
        ws.title = "Job Template"
        
        # Add headers
        headers = [
            'Title',
            'Department', 
            'Location',
            'Openings',
            'Requirements',
            'Tech Skills',
            'Soft Skills',
            'Description',
            'Expiry Date'
        ]
        
        for col, header in enumerate(headers, 1):
            ws.cell(row=1, column=col, value=header)
        
        # Add sample data
        sample_data = [
            'Frontend Developer',
            'Technology',
            'Hyderabad,Bangalore',
            '3',
            '3+ years React experience, strong JavaScript fundamentals',
            'React,JavaScript,TypeScript,CSS,HTML5',
            'Communication,Teamwork,Problem Solving',
            'Develop and maintain responsive web applications using modern frontend technologies',
            '2024-03-15'
        ]
        
        for col, data in enumerate(sample_data, 1):
            ws.cell(row=2, column=col, value=data)
        
        # Create response
        buffer = io.BytesIO()
        wb.save(buffer)
        buffer.seek(0)
        
        response = HttpResponse(
            buffer.getvalue(),
            content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )
        response['Content-Disposition'] = 'attachment; filename="job_template.xlsx"'
        
        return response

class DownloadWordTemplateView(APIView):
    # permission_classes = [IsAuthenticated]
    
    def get(self, request):
        from docx import Document
        from docx.shared import Inches
        import io
        
        # Create a new document
        doc = Document()
        
        # Add title
        doc.add_heading('Job Profile Template', 0)
        
        # Add instructions
        doc.add_paragraph('Instructions: Fill in the details below for each job position.')
        doc.add_paragraph('')
        
        # Add template fields
        doc.add_paragraph('Job Title: [Enter Job Title]')
        doc.add_paragraph('Department: [Enter Department]')
        doc.add_paragraph('Locations: [Enter comma-separated locations, e.g., Hyderabad, Bangalore]')
        doc.add_paragraph('Openings: [Enter number of openings]')
        doc.add_paragraph('')
        doc.add_paragraph('Technical Requirements:')
        doc.add_paragraph('[List technical skills and qualifications, one per line]')
        doc.add_paragraph('')
        doc.add_paragraph('Soft Skills:')
        doc.add_paragraph('[List desired soft skills, one per line]')
        doc.add_paragraph('')
        doc.add_paragraph('Job Description:')
        doc.add_paragraph('[Describe the job role, responsibilities, and expectations]')
        doc.add_paragraph('')
        doc.add_paragraph('Application Deadline: [YYYY-MM-DD]')
        
        # Save to buffer
        buffer = io.BytesIO()
        doc.save(buffer)
        buffer.seek(0)
        
        response = HttpResponse(
            buffer.getvalue(),
            content_type='application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        )
        response['Content-Disposition'] = 'attachment; filename="job_template.docx"'
        
        return response