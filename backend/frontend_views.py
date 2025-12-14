from django.shortcuts import render

def landing_page(request):
    return render(request, 'landing.html')

def login_page(request):
    return render(request, 'login.html')

def client_homepage(request):
    return render(request, 'client-homepage.html')

def vendor_homepage(request):
    return render(request, 'vendor-homepage.html')

def my_orders(request):
    return render(request, 'my-orders.html')

def welcome_page(request):
    return render(request, 'welcome.html')

def help_center_page(request):
    return render(request, 'help-center.html')
