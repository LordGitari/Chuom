from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Review
from vendors.models import Vendor
import json

@csrf_exempt
def vendor_reviews(request, vendor_id):
    reviews = Review.objects.filter(vendor_id=vendor_id)
    data = []
    total_food = total_hygiene = total_service = 0
    
    for review in reviews:
        data.append({
            'id': review.id,
            'user': review.user.username,
            'rating': review.rating,
            'comment': review.comment,
            'food_quality': review.food_quality,
            'hygiene_rating': review.hygiene_rating,
            'service_rating': review.service_rating,
            'photo': review.photo.url if review.photo else None,
            'created_at': review.created_at.strftime('%Y-%m-%d')
        })
        total_food += review.food_quality
        total_hygiene += review.hygiene_rating
        total_service += review.service_rating
    
    count = len(data)
    breakdown = {
        'avg_food_quality': round(total_food / count, 2) if count > 0 else 0,
        'avg_hygiene': round(total_hygiene / count, 2) if count > 0 else 0,
        'avg_service': round(total_service / count, 2) if count > 0 else 0
    }
    
    return JsonResponse({'reviews': data, 'ratings_breakdown': breakdown})