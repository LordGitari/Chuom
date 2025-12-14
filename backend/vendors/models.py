from django.db import models
from django.contrib.auth.models import User
from math import radians, sin, cos, sqrt, atan2

class Vendor(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    business_name = models.CharField(max_length=255)
    description = models.TextField()
    address = models.CharField(max_length=500)
    phone_number = models.CharField(max_length=15)
    latitude = models.DecimalField(max_digits=9, decimal_places=6)
    longitude = models.DecimalField(max_digits=9, decimal_places=6)
    is_verified = models.BooleanField(default=False)
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.00)
    is_open = models.BooleanField(default=True)
    dietary_options = models.CharField(max_length=255, blank=True, help_text='Comma-separated: vegetarian,vegan,halal,gluten-free')
    opening_time = models.TimeField(null=True, blank=True)
    closing_time = models.TimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.business_name
    
    def calculate_distance(self, user_lat, user_lon):
        """Calculate distance in kilometers using Haversine formula"""
        R = 6371  # Earth's radius in km
        lat1, lon1 = radians(float(user_lat)), radians(float(user_lon))
        lat2, lon2 = radians(float(self.latitude)), radians(float(self.longitude))
        dlat = lat2 - lat1
        dlon = lon2 - lon1
        a = sin(dlat/2)**2 + cos(lat1) * cos(lat2) * sin(dlon/2)**2
        c = 2 * atan2(sqrt(a), sqrt(1-a))
        return R * c