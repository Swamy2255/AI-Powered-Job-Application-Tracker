from django.urls import path
from .views import *



urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('applications/', JobApplicationViewSet.as_view(), name='applications'),
    path('applications/<int:pk>/', JobApplicationDetail.as_view(), name='application-detail'),
    path('documents/', DocumentUploadView.as_view(), name='documents'),
    path('reminders/', ReminderView.as_view(), name='reminders'),
    path('analytics/', AnalyticsView.as_view(), name='analytics'),
   path("mock/google/", MockGoogleJobs.as_view()),
    path("mock/amazon/", MockAmazonJobs.as_view()),
    path("mock/ibm/", MockIBMJobs.as_view()),
    path("mock/accenture/", MockAccentureJobs.as_view()),
    path("mock/pwc/", MockPwCJobs.as_view()),
    path("mock/deloitte/", MockDeloitteJobs.as_view()),
    path("mock/meta/", MockMetaJobs.as_view()),

    path("mock/all-tech-jobs/", MockAllTechJobs.as_view()),
    path("applications/<int:job_id>/status/", UpdateJobStatus.as_view()),  
path("applications/progress-board/", JobProgressBoard.as_view()),  
path("applications/applied/", AppliedJobs.as_view()),
  path("mentor-chat/", MentorChatView.as_view(), name="mentor-chat"),
    path("mock-interview/", MockInterviewView.as_view(), name="mock-interview"),

    path('mock/recommendations/<int:job_id>/', JobRecommendations.as_view(), name='job-recommendations'),
]
