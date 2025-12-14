// Login functionality for Chuom

const API_BASE = 'http://192.168.0.14:8000/api';

// Load saved username if remember me was checked
document.addEventListener('DOMContentLoaded', function() {
    const rememberedUser = localStorage.getItem('chuom_remember_user');
    if (rememberedUser) {
        document.getElementById('username').value = rememberedUser;
        document.getElementById('remember').checked = true;
    }
});

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
}

// Handle form submission
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Show loading state
    const form = document.querySelector('.form-container');
    const errorDiv = document.getElementById('errorMessage');
    
    form.classList.add('loading');
    errorDiv.style.display = 'none';
    
    try {
        // Simulate API call (replace with actual authentication)
        await simulateLogin(username, password);
        
        // Store login state
        localStorage.setItem('chuom_logged_user', username);
        
        // Handle remember me
        if (remember) {
            localStorage.setItem('chuom_remember_user', username);
        } else {
            localStorage.removeItem('chuom_remember_user');
        }
        
        // Check if user has existing data (returning user)
        const existingUserData = localStorage.getItem(`chuom_user_data_${username}`);
        const existingUserType = localStorage.getItem(`chuom_user_type_${username}`);
        
        showSuccess();
        
        if (existingUserData && existingUserType) {
            // Returning user - restore their data and go directly to homepage
            localStorage.setItem('chuom_user_data', existingUserData);
            localStorage.setItem('chuom_user_type', existingUserType);
            redirectToHomepage(existingUserType);
        } else {
            // New user - go directly to client homepage
            window.location.href = 'client-homepage.html';
        }
        
    } catch (error) {
        // Show error message
        errorDiv.textContent = error.message;
        errorDiv.style.display = 'block';
        form.classList.remove('loading');
    }
});

// Simulate login API call
async function simulateLogin(username, password) {
    return new Promise((resolve, reject) => {
        // Check for reset password
        const savedPassword = localStorage.getItem(`chuom_password_${username}`);
        
        if (savedPassword && password === savedPassword) {
            resolve({ success: true, user: username });
        } else if (username === 'john' && password === 'password123') {
            resolve({ success: true, user: username });
        } else if (username === 'mama_njeri' && password === 'password123') {
            resolve({ success: true, user: username, type: 'vendor' });
        } else if (username && password) {
            // Allow any non-empty credentials for demo
            resolve({ success: true, user: username });
        } else {
            reject(new Error('Please enter both username and password'));
        }
    });
}

// Show success animation
function showSuccess() {
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.innerHTML = '<i class="fas fa-check"></i> Success!';
    loginBtn.style.background = 'linear-gradient(135deg, #00b894, #00a085)';
}

// Redirect to appropriate homepage based on user type
function redirectToHomepage(userType) {
    if (userType === 'client') {
        window.location.href = 'client-homepage.html';
    } else if (userType === 'vendor') {
        window.location.href = 'vendor-homepage.html';
    } else {
        window.location.href = 'welcome.html';
    }
}

// Add input animations
document.querySelectorAll('.input-group input').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Mock Google login (like AI chat)
function handleGoogleLogin() {
    const googleEmails = [
        'john.doe@gmail.com',
        'mary.wanjiku@gmail.com',
        'peter.omondi@gmail.com',
        'sarah.njeri@gmail.com'
    ];
    
    const randomEmail = googleEmails[Math.floor(Math.random() * googleEmails.length)];
    const userName = randomEmail.split('@')[0].replace('.', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    
    localStorage.setItem('chuom_logged_user', randomEmail);
    localStorage.setItem('chuom_user_name', userName);
    localStorage.setItem('chuom_login_method', 'google');
    
    const btn = document.querySelector('.google-btn');
    btn.innerHTML = '<i class="fas fa-check"></i> Signed in with Google';
    btn.style.background = '#00b894';
    
    setTimeout(() => {
        window.location.href = 'client-homepage.html';
    }, 1000);
}

// Social login handlers
document.querySelector('.google-btn').addEventListener('click', function(e) {
    e.preventDefault();
    handleGoogleLogin();
});

// Forgot password handler
document.querySelector('.forgot-password').addEventListener('click', function(e) {
    e.preventDefault();
    showForgotPasswordModal();
});

function showForgotPasswordModal() {
    const modal = document.createElement('div');
    modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 10000; animation: fadeIn 0.3s;';
    
    const resetCode = Math.floor(100000 + Math.random() * 900000);
    
    modal.innerHTML = `
        <div style="background: white; border-radius: 20px; padding: 40px; max-width: 450px; width: 90%; box-shadow: 0 20px 60px rgba(0,0,0,0.3); animation: slideUp 0.3s;">
            <div style="text-align: center; margin-bottom: 30px;">
                <i class="fas fa-lock" style="font-size: 3rem; color: #000; margin-bottom: 15px;"></i>
                <h3 style="margin: 0; color: #000;">Reset Password</h3>
                <p style="color: #666; margin-top: 10px;">Enter your email to receive a reset code</p>
            </div>
            
            <div id="resetStep1">
                <input type="text" id="resetEmail" placeholder="Email or Phone Number" style="width: 100%; padding: 15px; border: 2px solid #e0e0e0; border-radius: 10px; font-size: 16px; margin-bottom: 20px; outline: none;">
                <button onclick="sendResetCode(${resetCode})" style="width: 100%; padding: 15px; background: #000; color: white; border: none; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer; transition: all 0.3s;">Send Reset Code</button>
            </div>
            
            <div id="resetStep2" style="display: none;">
                <div style="background: #f0f0f0; padding: 15px; border-radius: 10px; margin-bottom: 20px; text-align: center;">
                    <small style="color: #666;">Reset code sent to</small>
                    <div id="sentTo" style="font-weight: 600; color: #000; margin-top: 5px;"></div>
                    <div style="background: #000; color: white; padding: 10px; border-radius: 8px; margin-top: 10px; font-size: 1.5rem; letter-spacing: 3px;">${resetCode}</div>
                    <small style="color: #999; margin-top: 5px; display: block;">(Demo: Code shown above)</small>
                </div>
                <input type="text" id="resetCodeInput" placeholder="Enter 6-digit code" maxlength="6" style="width: 100%; padding: 15px; border: 2px solid #e0e0e0; border-radius: 10px; font-size: 16px; margin-bottom: 20px; outline: none; text-align: center; letter-spacing: 5px;">
                <button onclick="verifyResetCode(${resetCode})" style="width: 100%; padding: 15px; background: #000; color: white; border: none; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer;">Verify Code</button>
            </div>
            
            <div id="resetStep3" style="display: none;">
                <input type="password" id="newPassword" placeholder="New Password" style="width: 100%; padding: 15px; border: 2px solid #e0e0e0; border-radius: 10px; font-size: 16px; margin-bottom: 15px; outline: none;">
                <input type="password" id="confirmPassword" placeholder="Confirm Password" style="width: 100%; padding: 15px; border: 2px solid #e0e0e0; border-radius: 10px; font-size: 16px; margin-bottom: 20px; outline: none;">
                <button onclick="resetPassword()" style="width: 100%; padding: 15px; background: #000; color: white; border: none; border-radius: 10px; font-size: 16px; font-weight: 600; cursor: pointer;">Reset Password</button>
            </div>
            
            <button onclick="closeForgotPasswordModal()" style="width: 100%; padding: 12px; background: transparent; color: #666; border: none; border-radius: 10px; font-size: 14px; cursor: pointer; margin-top: 15px;">Cancel</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.id = 'forgotPasswordModal';
}

function sendResetCode(code) {
    const email = document.getElementById('resetEmail').value.trim();
    
    if (!email) {
        alert('Please enter your email or phone number');
        return;
    }
    
    document.getElementById('sentTo').textContent = email;
    document.getElementById('resetStep1').style.display = 'none';
    document.getElementById('resetStep2').style.display = 'block';
    
    localStorage.setItem('reset_email', email);
}

function verifyResetCode(correctCode) {
    const enteredCode = document.getElementById('resetCodeInput').value;
    
    if (enteredCode == correctCode) {
        document.getElementById('resetStep2').style.display = 'none';
        document.getElementById('resetStep3').style.display = 'block';
    } else {
        alert('Invalid code. Please try again.');
    }
}

function resetPassword() {
    const newPass = document.getElementById('newPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    const email = localStorage.getItem('reset_email');
    
    if (!newPass || newPass.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    if (newPass !== confirmPass) {
        alert('Passwords do not match');
        return;
    }
    
    localStorage.setItem(`chuom_password_${email}`, newPass);
    
    const modal = document.getElementById('forgotPasswordModal');
    modal.innerHTML = `
        <div style="background: white; border-radius: 20px; padding: 40px; max-width: 450px; width: 90%; box-shadow: 0 20px 60px rgba(0,0,0,0.3); text-align: center;">
            <i class="fas fa-check-circle" style="font-size: 4rem; color: #00b894; margin-bottom: 20px;"></i>
            <h3 style="color: #000; margin-bottom: 10px;">Password Reset Successful!</h3>
            <p style="color: #666;">You can now login with your new password</p>
        </div>
    `;
    
    setTimeout(() => {
        closeForgotPasswordModal();
        document.getElementById('username').value = email;
        document.getElementById('password').value = newPass;
    }, 2000);
}

function closeForgotPasswordModal() {
    const modal = document.getElementById('forgotPasswordModal');
    if (modal) modal.remove();
}