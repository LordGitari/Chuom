import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'chuom.settings')
django.setup()

from vendors.models import Vendor
from orders.models import MenuItem

# Update existing vendor with new fields
vendor = Vendor.objects.first()
if vendor:
    vendor.is_open = True
    vendor.dietary_options = 'halal,vegetarian'
    vendor.opening_time = '08:00'
    vendor.closing_time = '20:00'
    vendor.save()
    print(f"Updated {vendor.business_name}")
    
    # Create sample menu items
    menu_items = [
        {'name': 'Nyama Choma', 'price': 500, 'category': 'Main Course', 'dietary_tags': 'halal'},
        {'name': 'Ugali', 'price': 100, 'category': 'Side Dish', 'dietary_tags': 'vegetarian,vegan'},
        {'name': 'Sukuma Wiki', 'price': 150, 'category': 'Vegetables', 'dietary_tags': 'vegetarian,vegan'},
        {'name': 'Chapati', 'price': 50, 'category': 'Bread', 'dietary_tags': 'vegetarian'},
        {'name': 'Pilau', 'price': 300, 'category': 'Main Course', 'dietary_tags': 'halal'},
    ]
    
    for item_data in menu_items:
        MenuItem.objects.get_or_create(
            vendor=vendor,
            name=item_data['name'],
            defaults={
                'description': f'Delicious {item_data["name"]}',
                'price': item_data['price'],
                'category': item_data['category'],
                'dietary_tags': item_data['dietary_tags'],
                'is_available': True
            }
        )
    
    print(f"Created {len(menu_items)} menu items")
else:
    print("No vendor found. Run create_sample_data.py first")
