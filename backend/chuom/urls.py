from django.contrib import admin
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
import sys
import os
sys.path.insert(0, os.path.dirname(__file__) + '/..')
from vendors.views import vendor_list, vendor_detail
from reviews.views import vendor_reviews
from orders.views import menu_items, price_comparison, create_order, order_history
from orders.mpesa_views import stk_push, mpesa_callback
from ai_views import ai_chat
from frontend_views import landing_page, login_page, client_homepage, vendor_homepage, my_orders, welcome_page, help_center_page
from django.views.generic import TemplateView

urlpatterns = [
    path('', client_homepage, name='home'),
    path('landing.html', landing_page, name='landing_html'),
    path('login.html', login_page, name='login'),
    path('client-homepage.html', client_homepage, name='client_homepage'),
    path('vendor-homepage.html', vendor_homepage, name='vendor_homepage'),
    path('my-orders.html', my_orders, name='my_orders'),

    path('welcome.html', welcome_page, name='welcome'),
    path('help-center.html', help_center_page, name='help_center'),
    path('ai-chat-widget.html', TemplateView.as_view(template_name='ai-chat-widget.html'), name='ai_widget'),
    path('admin/', admin.site.urls),
    path('api/vendors/', vendor_list, name='vendor_list'),
    path('api/vendors/<int:vendor_id>/', vendor_detail, name='vendor_detail'),
    path('api/vendors/<int:vendor_id>/reviews/', vendor_reviews, name='vendor_reviews'),
    path('api/vendors/<int:vendor_id>/menu/', menu_items, name='menu_items'),
    path('api/orders/create/', create_order, name='create_order'),
    path('api/orders/history/<int:user_id>/', order_history, name='order_history'),
    path('api/menu/compare/', price_comparison, name='price_comparison'),
    path('api/mpesa/stk-push/', stk_push, name='mpesa_stk_push'),
    path('api/mpesa/callback/', mpesa_callback, name='mpesa_callback'),
    path('api/ai/chat/', ai_chat, name='ai_chat'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATICFILES_DIRS[0])
    # Serve food images from root
    from django.views.static import serve
    urlpatterns += [
        path('<str:filename>.jpeg', serve, {'document_root': settings.BASE_DIR.parent}),
    ]