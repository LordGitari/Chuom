from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.models import User
from .models import Vendor
import json

@csrf_exempt
def vendor_list(request):
    vendors = Vendor.objects.filter(is_verified=True)
    user_lat = request.GET.get('lat')
    user_lon = request.GET.get('lon')
    dietary = request.GET.get('dietary', '')
    
    data = []
    for vendor in vendors:
        if dietary and dietary not in vendor.dietary_options:
            continue
            
        vendor_data = {
            'id': vendor.id,
            'business_name': vendor.business_name,
            'description': vendor.description,
            'address': vendor.address,
            'phone_number': vendor.phone_number,
            'rating': float(vendor.rating),
            'latitude': float(vendor.latitude),
            'longitude': float(vendor.longitude),
            'is_open': vendor.is_open,
            'dietary_options': vendor.dietary_options.split(',') if vendor.dietary_options else [],
            'opening_time': vendor.opening_time.strftime('%H:%M') if vendor.opening_time else None,
            'closing_time': vendor.closing_time.strftime('%H:%M') if vendor.closing_time else None
        }
        
        if user_lat and user_lon:
            distance = vendor.calculate_distance(user_lat, user_lon)
            vendor_data['distance_km'] = round(distance, 2)
            vendor_data['walking_time_min'] = round(distance * 12)  # ~5 km/h walking speed
            vendor_data['driving_time_min'] = round(distance * 2)   # ~30 km/h city driving
        
        data.append(vendor_data)
    
    if user_lat and user_lon:
        data.sort(key=lambda x: x.get('distance_km', float('inf')))
    
    return JsonResponse({'vendors': data})

@csrf_exempt
def vendor_detail(request, vendor_id):
    try:
        vendor = Vendor.objects.get(id=vendor_id)
        user_lat = request.GET.get('lat')
        user_lon = request.GET.get('lon')
        
        data = {
            'id': vendor.id,
            'business_name': vendor.business_name,
            'description': vendor.description,
            'address': vendor.address,
            'phone_number': vendor.phone_number,
            'rating': float(vendor.rating),
            'latitude': float(vendor.latitude),
            'longitude': float(vendor.longitude),
            'is_open': vendor.is_open,
            'dietary_options': vendor.dietary_options.split(',') if vendor.dietary_options else [],
            'opening_time': vendor.opening_time.strftime('%H:%M') if vendor.opening_time else None,
            'closing_time': vendor.closing_time.strftime('%H:%M') if vendor.closing_time else None
        }
        
        if user_lat and user_lon:
            distance = vendor.calculate_distance(user_lat, user_lon)
            data['distance_km'] = round(distance, 2)
            data['walking_time_min'] = round(distance * 12)
            data['driving_time_min'] = round(distance * 2)
        
        return JsonResponse(data)
    except Vendor.DoesNotExist:
        return JsonResponse({'error': 'Vendor not found'}, status=404)