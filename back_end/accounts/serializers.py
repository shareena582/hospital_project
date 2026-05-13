from rest_framework import serializers
from .models import User,Appointment
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['username','password','role']
        extra_kwargs = {
            'password':{'write_only':True}
        }
    def create(self,validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password'],
            role=validated_data.get('role', 'patient')

        )
        return user    
class MyTokenSerializer(TokenObtainPairSerializer):
    def validate(self,attrs):
        
        data = super().validate(attrs)
        user = self.user
        # add role to response
        data['role'] = user.role
        data['username'] = user.username
        return data
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username']    

class AppointmentSerializer(serializers.ModelSerializer):
    doctor_name = serializers.CharField(source='doctor.username',read_only=True)
    patient_name = serializers.CharField(
        source='patient.username',
        read_only=True
    )


    class Meta:
        model = Appointment
        fields = '__all__'
        read_only_fields = ['patient','status']

    def validate_doctor(self, value):
        if value.role != 'doctor':
            raise serializers.ValidationError("Selected user is not a doctor")
        return value
