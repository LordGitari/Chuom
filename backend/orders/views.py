from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth.decorators import login_required
from .models import Order, MenuItem, OrderItem
from vendors.models import Vendor
import json


@csrf_exempt
def menu_items(request, vendor_id):
    items = MenuItem.objects.filter(vendor_id=vendor_id, is_available=True)
    data = [{
        'id': item.id,
        'name': item.name,
        'description': item.description,
        'price': float(item.price),
        'category': item.category,
        'dietary_tags': item.dietary_tags.split(',') if item.dietary_tags else [],
        'image': item.image.url if item.image else None
    } for item in items]
    return JsonResponse({'menu_items': data})


@csrf_exempt
def price_comparison(request):
    item_name = request.GET.get('item', '')
    if not item_name:
        return JsonResponse({'error': 'Item name required'}, status=400)
    
    items = MenuItem.objects.filter(name__icontains=item_name, is_available=True).select_related('vendor')
    data = [{
        'id': item.id,
        'name': item.name,
        'price': float(item.price),
        'vendor_name': item.vendor.business_name,
        'vendor_id': item.vendor.id,
        'vendor_rating': float(item.vendor.rating)
    } for item in items]
    return JsonResponse({'items': data})


@csrf_exempt
def create_order(request):
    if request.method != 'POST':
        return JsonResponse({'error': 'POST required'}, status=405)
    
    data = json.loads(request.body)
    user_id = data.get('user_id')
    vendor_id = data.get('vendor_id')
    items = data.get('items', [])
    scheduled_time = data.get('scheduled_time')
    
    order = Order.objects.create(
        user_id=user_id,
        vendor_id=vendor_id,
        total_amount=0,
        scheduled_time=scheduled_time,
        notes=data.get('notes', '')
    )
    
    total = 0
    for item in items:
        menu_item = MenuItem.objects.get(id=item['menu_item_id'])
        OrderItem.objects.create(
            order=order,
            menu_item=menu_item,
            quantity=item['quantity'],
            price=menu_item.price
        )
        total += menu_item.price * item['quantity']
    
    order.total_amount = total
    order.save()
    
    return JsonResponse({'order_id': order.id, 'total': float(total)})


@csrf_exempt
def order_history(request, user_id):
    orders = Order.objects.filter(user_id=user_id).select_related('vendor').order_by('-created_at')
    data = [{
        'id': order.id,
        'vendor_name': order.vendor.business_name,
        'status': order.status,
        'total_amount': float(order.total_amount),
        'scheduled_time': order.scheduled_time.isoformat() if order.scheduled_time else None,
        'created_at': order.created_at.strftime('%Y-%m-%d %H:%M'),
        'items_count': order.orderitem_set.count()
    } for order in orders]
    return JsonResponse({'orders': data})
