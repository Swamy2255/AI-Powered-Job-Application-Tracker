import openai
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.db.models import Count
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from django.http import JsonResponse
from django.utils import timezone
from .models import JobApplication, Document, Reminder
from .serializers import *
import os, json
import random

from openai import OpenAI
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


# FR-1: REGISTER (PUBLIC)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]   # IMPORTANT: allow public access



# FR-1: LOGIN (JWT)

class LoginView(APIView):
    permission_classes = [AllowAny]   # login must be public

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(username=username, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                "refresh": str(refresh),
                "access": str(refresh.access_token),
                "message": "Login Successful"
            })

        return Response({"error": "Invalid credentials"}, status=401)



# FR-2 & FR-3: JOB APPLICATION CRUD

class JobApplicationViewSet(generics.ListCreateAPIView):
    serializer_class = JobApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return JobApplication.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class JobApplicationDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = JobApplicationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return JobApplication.objects.filter(user=self.request.user)



# FR-4: DOCUMENT UPLOAD

class DocumentUploadView(generics.ListCreateAPIView):
    serializer_class = DocumentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Document.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)



# FR-5: REMINDERS

class ReminderView(generics.ListCreateAPIView):
    serializer_class = ReminderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Reminder.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)



# FR-6: ANALYTICS

class AnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        job_data = JobApplication.objects.filter(user=request.user)
        total = job_data.count()

        status_count = job_data.values("status").annotate(total=Count("status"))

        return Response({
            "total_applications": total,
            "status_breakdown": status_count,
        })



# MOCK JOB SOURCES (PUBLIC)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def load_json(file_name):
    """Reusable helper function to load JSON mock data."""
    path = os.path.join(BASE_DIR, "mock_data", file_name)
    with open(path, "r") as file:
        return json.load(file)


class MockGoogleJobs(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return JsonResponse(load_json("google_jobs.json"), safe=False)


class MockAmazonJobs(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return JsonResponse(load_json("amazon_jobs.json"), safe=False)


class MockIBMJobs(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return JsonResponse(load_json("ibm_jobs.json"), safe=False)


class MockAccentureJobs(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return JsonResponse(load_json("accenture_jobs.json"), safe=False)


class MockPwCJobs(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return JsonResponse(load_json("pwc_jobs.json"), safe=False)


class MockDeloitteJobs(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return JsonResponse(load_json("deloitte_jobs.json"), safe=False)


class MockMetaJobs(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return JsonResponse(load_json("meta_jobs.json"), safe=False)



class MockAllTechJobs(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        sources = [
            "google_jobs.json",
            "amazon_jobs.json",
            "ibm_jobs.json",
            "accenture_jobs.json",
            "pwc_jobs.json",
            "deloitte_jobs.json",
            "meta_jobs.json",
            "linkedin_jobs.json",
            "indeed_jobs.json",
            "glassdoor_jobs.json"
        ]

        all_jobs = []

        # Load jobs from all JSON files
        for src in sources:
            try:
                all_jobs.extend(load_json(src))
            except FileNotFoundError:
                continue  # skip missing mock files

     
        random.shuffle(all_jobs)

        # Optional: limit results (e.g., ?limit=20)
        limit = request.GET.get("limit")
        if limit and limit.isdigit():
            all_jobs = all_jobs[:int(limit)]

        return JsonResponse(all_jobs, safe=False)



# AI-STYLE JOB RECOMMENDATIONS (UPGRADED)

class JobRecommendations(APIView):
    permission_classes = [AllowAny]

    def get(self, request, job_id):
        # 1. Retrieve the user's selected job
        try:
            user_job = JobApplication.objects.get(id=job_id)
        except JobApplication.DoesNotExist:
            return JsonResponse({"error": "Job not found"}, status=404)

        # Prepare cleaned search keywords
        search_keywords = set(
            (user_job.position + " " + (user_job.notes or "")).lower().split()
        )

        # NEW: Full list of mock files (LinkedIn, Indeed, Glassdoor, Google, Amazon, IBM, Meta, Accenture, PwC, Deloitte)
        sources = [
            "linkedin_jobs.json",
            "indeed_jobs.json",
            "glassdoor_jobs.json",
            "google_jobs.json",
            "amazon_jobs.json",
            "ibm_jobs.json",
            "accenture_jobs.json",
            "pwc_jobs.json",
            "deloitte_jobs.json",
            "meta_jobs.json",
        ]

        recommendations = []
        scored_jobs = []

        # 2. Search across all mock job files
        for file_name in sources:
            try:
                job_list = load_json(file_name)
            except:
                continue

            for job in job_list:
                # Convert all text fields to lowercase for case-insensitive search
                job_position = job.get("position", "").lower()
                job_company  = job.get("company", "").lower()
                job_skills   = " ".join(job.get("skills", [])).lower()
                job_keywords = " ".join(job.get("keywords", [])).lower()

                full_text = " ".join([job_position, job_company, job_skills, job_keywords])

                # Scoring-based matching (better ranking)
                score = 0
                for kw in search_keywords:
                    if kw in job_position:
                        score += 3   # strong match
                    if kw in job_company:
                        score += 2
                    if kw in job_skills or kw in job_keywords:
                        score += 1

                if score > 0:
                    scored_jobs.append((score, job))

        # Sort by highest score
        scored_jobs.sort(key=lambda x: x[0], reverse=True)

        # Extract only job objects (unique results)
        seen = set()
        recommendations = []
        for score, job in scored_jobs:
            uid = (job.get("company"), job.get("position"))
            if uid not in seen:
                recommendations.append(job)
                seen.add(uid)

        # 3. Fallback if no matching jobs found
        if not recommendations:
            fallback_jobs = load_json("linkedin_jobs.json")
            recommendations = fallback_jobs[:5]  # return 5 generic jobs

        return JsonResponse(recommendations, safe=False)


class UpdateJobStatus(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, job_id):
        try:
            job = JobApplication.objects.get(id=job_id, user=request.user)
        except JobApplication.DoesNotExist:
            return JsonResponse({"error": "Job not found"}, status=404)

        new_status = request.data.get("status")

        if new_status not in ["Applied", "Interview", "Offer", "Rejected"]:
            return JsonResponse({"error": "Invalid status"}, status=400)

        job.status = new_status
        job.save()

        return JsonResponse({"message": "Status updated", "new_status": new_status})

class JobProgressBoard(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        jobs = JobApplication.objects.filter(user=request.user)

        # Default known stages
        progress_data = {
            "Interested": [],
            "Applied": [],
            "Screening": [],
            "Interview": [],
            "Offer": [],
            "Rejected": [],
        }

        for job in jobs:
            status = job.status.strip()

            # Auto-create category if a new status appears
            if status not in progress_data:
                progress_data[status] = []

            progress_data[status].append(JobApplicationSerializer(job).data)

        return JsonResponse(progress_data, safe=False)

    
class AppliedJobs(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        applied_jobs = JobApplication.objects.filter(user=request.user, status="Applied")
        return JsonResponse(
            JobApplicationSerializer(applied_jobs, many=True).data,
            safe=False
        )

class MentorChatView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        message = request.data.get("message", "")
        if not message:
            return JsonResponse({"error": "Message is required"}, status=400)

        # Get latest job
        latest_job = JobApplication.objects.filter(user=request.user).order_by("-id").first()
        job_context = ""
        if latest_job:
            job_context = f"""
            Latest job applied:
            Company: {latest_job.company}
            Position: {latest_job.position}
            Status: {latest_job.status}
            Notes: {latest_job.notes}
            """

        convo_text = f"""
        You are an AI career mentor.

        User: {request.user.username}

        Job context:
        {job_context}

        User message:
        {message}

        Respond with:
        - Friendly tone
        - Job recommendations
        - Interview tips
        - Skill improvement guidance
        """

        try:
            response = client.responses.create(
                model="gpt-5-nano",   # small, fast, supported
                input=convo_text
            )

            reply = response.output_text
            return JsonResponse({"reply": reply})

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

class MockInterviewView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        job_id = request.data.get("job_id")
        answer = request.data.get("answer", "").strip()

        if not job_id:
            return JsonResponse({"error": "job_id is required"}, status=400)

        # Fetch job details
        try:
            job = JobApplication.objects.get(id=job_id, user=request.user)
        except JobApplication.DoesNotExist:
            return JsonResponse({"error": "Job not found"}, status=404)

        base_context = f"""
        Candidate applied for:
        Role: {job.position}
        Company: {job.company}
        Notes: {job.notes}
        """

        # =====================================================
        # 1️⃣ FIRST CALL → Generate Interview Question
        # =====================================================
        if answer == "":
            convo_text = f"""
            {base_context}

            Task:
            Generate ONE strong interview question directly relevant to the role.

            Respond ONLY in pure JSON format (NO extra text):

            {{
                "question": "<the interview question>"
            }}
            """

        # =====================================================
        # 2️⃣ FOLLOW-UP CALL → Evaluate + Best Answer + Next Q
        # =====================================================
        else:
            convo_text = f"""
            {base_context}

            The candidate answered:
            "{answer}"

            Your tasks:
            1. Evaluate the response (strengths + weaknesses).
            2. Score the answer on a scale of 1–10.
            3. Provide the BEST POSSIBLE ANSWER (ideal top candidate response).
            4. Generate ONE follow-up interview question.

            Respond ONLY in strict JSON format:

            {{
                "evaluation": "<clear feedback>",
                "score": 7,
                "best_answer": "<ideal perfect answer>",
                "next_question": "<follow-up question>"
            }}
            """

        # =====================================================
        # 3️⃣ SEND REQUEST TO GPT-5-NANO
        # =====================================================
        try:
            response = client.responses.create(
                model="gpt-5-nano",
                input=convo_text
            )

            raw_text = response.output_text.strip()

            # JSON validation
            try:
                parsed_json = json.loads(raw_text)
            except json.JSONDecodeError:
                # Fallback wrapper so UI does not break
                parsed_json = {
                    "error": "Invalid JSON returned by model",
                    "raw_response": raw_text
                }

            return JsonResponse(parsed_json, safe=False)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
