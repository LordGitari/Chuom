import requests

API_KEY = 'AIzaSyBJcq454wmSTbEHiG1ZKxpTySadUUQSFYs'
url = f'https://generativelanguage.googleapis.com/v1beta/models?key={API_KEY}'

try:
    response = requests.get(url)
    data = response.json()
    
    print("Available Models:")
    print("=" * 50)
    
    if 'models' in data:
        for model in data['models']:
            print(f"\nModel: {model['name']}")
            print(f"Display Name: {model.get('displayName', 'N/A')}")
            print(f"Supported Methods: {model.get('supportedGenerationMethods', [])}")
    else:
        print("Error:", data)
        
except Exception as e:
    print(f"Error: {e}")
