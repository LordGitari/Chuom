from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .mpesa import MpesaClient

@csrf_exempt
def stk_push(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            phone = data.get('phone')
            amount = data.get('amount')
            account_reference = data.get('account_reference', 'Order')
            vendor_name = data.get('vendor_name', 'Vendor')
            
            mpesa = MpesaClient()
            response = mpesa.stk_push(phone, amount, account_reference, vendor_name)
            
            return JsonResponse(response)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)

@csrf_exempt
def mpesa_callback(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        # Process callback data here
        # Save transaction details to database
        return JsonResponse({'ResultCode': 0, 'ResultDesc': 'Success'})
    
    return JsonResponse({'error': 'Method not allowed'}, status=405)
