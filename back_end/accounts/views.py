from django.shortcuts import render
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .serializers import RegisterSerializer,AppointmentSerializer,MyTokenSerializer
from .models import Appointment
from  rest_framework_simplejwt.views import TokenObtainPairView

@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response({"message":"User created"})
    return Response(serializer.errors)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def protected_view(request):
    return Response({"message":"You are authenticated"})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def book_appointment(request):
    serializer = AppointmentSerializer(data=request.data)
    
    if serializer.is_valid():
        serializer.save(patient=request.user)
        return Response(serializer.data)
    
    return Response(serializer.errors)
from .models import User
from .serializers import UserSerializer

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def doctors(request):
    doctors = User.objects.filter(role='doctor')
    serializer = UserSerializer(doctors,many=True)
    return Response(serializer.data)
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def patient_appointments(request):

    print("USER:", request.user)
    print("ROLE:", request.user.role)
    print("PATIENT APPOINTMENTS:", Appointment.objects.filter(patient=request.user))

    appointments = Appointment.objects.filter(patient=request.user)
    serializer = AppointmentSerializer(appointments, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def doctor_appointments(request):

    print("USER:", request.user)
    print("ROLE:", request.user.role)
    print("APPOINTMENTS:", Appointment.objects.all())



    if request.user.role != 'doctor':
        return Response({'error':"only doctors can view this"})
    appointments = Appointment.objects.filter(doctor=request.user)
    serializer = AppointmentSerializer(appointments,many=True)
    return Response(serializer.data)

@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_appointment_status(request,id):
    try:
        appointment = Appointment.objects.get(id=id)
    except Appointment.DoesNotExist:
        return Response({"error":"Appointment not found"})
    
    if request.user.role != 'doctor':
        return Response({"error":"Only doctor can update"})
    
    if appointment.doctor != request.user:
        return Response({"error":"Not your appointment"})
    
    appointment.status = request.data.get('status')
    appointment.save()

    return Response({"message":"Status updated"})



class MyTokenView(TokenObtainPairView):
    serializer_class = MyTokenSerializer