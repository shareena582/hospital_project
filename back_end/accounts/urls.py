from django.urls import path
from .views import register,protected_view,book_appointment,patient_appointments,doctor_appointments,update_appointment_status,MyTokenView,doctors
   
urlpatterns = [
    path('register/',register),
    path('login/', MyTokenView.as_view()),  
    path('protected/',protected_view),
    path('my-appointments/',book_appointment),
    path('doctors/', doctors),
    path('patient-appointments/', patient_appointments),
    path('doctor-appointments/',doctor_appointments),
    path('update-status/<int:id>/',update_appointment_status),
    # path('api/login/',MyTokenView.as_view(),name='token_obtain_pair'),
]