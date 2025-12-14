@echo off
echo Starting Chuom Server on 192.168.0.14:8000
echo.
echo Access the site at:
echo   - http://192.168.0.14:8000
echo   - http://localhost:8000
echo.
cd backend
python manage.py runserver 192.168.0.14:8000
pause
