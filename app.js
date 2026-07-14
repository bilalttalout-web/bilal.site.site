// -------------------- RENDER FUNCTION --------------------
function renderApp() {
    const appHTML = `

    <!-- Login Screen -->
    <div id="login-screen" class="screen">
        <div class="content-box">
            <h2>Welcome Back</h2>
            <p>Sign in to track your bus</p>
            
            <!-- Tabs -->
            <div class="auth-tabs">
                <button class="auth-tab active" id="tab-email">Email</button>
                <button class="auth-tab" id="tab-phone">Phone OTP</button>
            </div>
            
            <!-- Email Login Form -->
            <form id="email-login-form" class="auth-form active">
                <div class="form-group">
                    <label for="login-email">Email Address</label>
                    <input type="email" id="login-email" placeholder="email@example.com" required>
                </div>
                <div class="form-group">
                    <label for="login-password">Password</label>
                    <input type="password" id="login-password" placeholder="••••••••" required>
                </div>
                <div class="form-options">
                    <label class="checkbox-container">
                        <input type="checkbox" id="login-remember" checked> Remember Me
                    </label>
                    <a href="#" id="go-forgot-btn" class="auth-link">Forgot Password?</a>
                </div>
                <div id="login-email-error" class="error-msg"></div>
                <button type="submit" class="btn">Sign In</button>
            </form>
            
            <!-- Phone Login Form -->
            <form id="phone-login-form" class="auth-form">
                <div class="form-group">
                    <label for="login-phone">Phone Number</label>
                    <div class="phone-input-group">
                        <span class="phone-prefix">+212</span>
                        <input type="tel" id="login-phone" placeholder="600000000" required>
                    </div>
                    <small class="help-text">Enter number without leading 0 (e.g. 612345678)</small>
                </div>
                <div id="otp-container" class="hidden">
                    <div class="form-group">
                        <label for="login-otp">OTP Verification Code</label>
                        <input type="text" id="login-otp" placeholder="123456" maxlength="6">
                    </div>
                </div>
                <div id="login-phone-error" class="error-msg"></div>
                <button type="button" id="send-otp-btn" class="btn">Send OTP</button>
                <button type="submit" id="verify-otp-btn" class="btn hidden">Verify & Login</button>
            </form>
            
            <!-- Social Login Divider -->
            <div class="social-divider">
                <span>or connect with</span>
            </div>
            
            <!-- Google Sign-In -->
            <button id="google-signin-btn" class="btn google-btn">
                <img src="https://lh3.googleusercontent.com/COxitl7wTBFScZ7P8vJUIU10uu3ODyU7C1g0GpdRzsuw2QEgOQi5g7wfDLXYgQA0YXXdx25YMsrmCmCsPP4hxthPbgg251AC3qiScU8" alt="Google logo">
                Sign in with Google
            </button>
            
            <!-- Switch to Register -->
            <p class="auth-footer">
                Don't have an account? <a href="#" id="go-register-btn" class="auth-link">Register Here</a>
            </p>
        </div>
    </div>

    <!-- Register Screen -->
    <div id="register-screen" class="screen">
        <div class="content-box">
            <h2>Create Account</h2>
            <p>Join Ouarzazate Bus Tracker</p>
            <form id="register-form">
                <div class="form-group">
                    <label for="reg-name">Full Name</label>
                    <input type="text" id="reg-name" required placeholder="John Doe">
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="reg-age">Age</label>
                        <input type="number" id="reg-age" required placeholder="20">
                    </div>
                    <div class="form-group">
                        <label for="reg-gender">Gender</label>
                        <select id="reg-gender" required>
                            <option value="">Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="reg-school">School</label>
                    <select id="reg-school" required>
                        <option value="">Select School</option>
                        <option value="OFPPT">OFPPT</option>
                        <option value="FPO">FPO</option>
                        <option value="IFMEREE">IFMEREE</option>
                        <option value="EST">EST</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="reg-email">Email Address</label>
                    <input type="email" id="reg-email" required placeholder="email@example.com">
                </div>
                <div class="form-group">
                    <label for="reg-password">Password</label>
                    <input type="password" id="reg-password" required placeholder="•••••••• (Min 6 chars)">
                </div>
                <div class="form-group">
                    <label for="reg-confirm-password">Confirm Password</label>
                    <input type="password" id="reg-confirm-password" required placeholder="••••••••">
                </div>
                <div id="register-error" class="error-msg"></div>
                <div id="register-success" class="success-msg" style="color: #27ae60; font-weight: 600; margin-bottom: 10px;"></div>
                <button type="submit" class="btn">Register</button>
            </form>
            <p class="auth-footer">
                Already have an account? <a href="#" id="go-login-btn" class="auth-link">Login Here</a>
            </p>
        </div>
    </div>

    <!-- Forgot Password Screen -->
    <div id="forgot-password-screen" class="screen">
        <div class="content-box">
            <h2>Reset Password</h2>
            <p>Enter your email and we'll send you a password recovery link</p>
            <form id="forgot-password-form">
                <div class="form-group">
                    <label for="forgot-email">Email Address</label>
                    <input type="email" id="forgot-email" required placeholder="email@example.com">
                </div>
                <div id="forgot-error" class="error-msg"></div>
                <div id="forgot-success" class="success-msg" style="color: #27ae60; font-weight: 600; margin-bottom: 10px;"></div>
                <button type="submit" class="btn">Send Reset Link</button>
            </form>
            <p class="auth-footer">
                Back to <a href="#" id="forgot-back-login-btn" class="auth-link">Login</a>
            </p>
        </div>
    </div>

    <!-- Reset Password Screen -->
    <div id="reset-password-screen" class="screen">
        <div class="content-box">
            <h2>New Password</h2>
            <p>Enter your new password below</p>
            <form id="reset-password-form">
                <div class="form-group">
                    <label for="reset-password">New Password</label>
                    <input type="password" id="reset-password" required placeholder="•••••••• (Min 6 chars)">
                </div>
                <div class="form-group">
                    <label for="reset-confirm-password">Confirm New Password</label>
                    <input type="password" id="reset-confirm-password" required placeholder="••••••••">
                </div>
                <div id="reset-error" class="error-msg"></div>
                <div id="reset-success" class="success-msg" style="color: #27ae60; font-weight: 600; margin-bottom: 10px;"></div>
                <button type="submit" class="btn">Update Password</button>
            </form>
        </div>
    </div>

    <!-- Onboarding Local Registration Screen -->
    <div id="form-screen" class="screen">
        <div class="content-box glass-effect">
            <h2 id="onboarding-title">User Registration</h2>
            <p id="onboarding-subtitle">Please enter your profile details to continue</p>
            <form id="user-form">
                <div class="form-group">
                    <label id="onboarding-lbl-name">Full Name</label>
                    <input type="text" id="name" required placeholder="Bilal Talout">
                </div>
                <div class="form-group">
                    <label id="onboarding-lbl-age">Age</label>
                    <input type="number" id="age" required placeholder="24">
                </div>
                <button type="submit" class="btn" id="onboarding-save-btn">Get Started</button>
            </form>
        </div>
    </div>

    <!-- Screen 2: Map -->
    <div id="map-screen" class="screen">
        <!-- Floating Hamburger menu and Header Controls -->
        <div class="map-screen-top-bar">
            <div class="top-bar-left">
                <button id="sidebar-toggle-btn" class="menu-toggle-btn"><i class="fas fa-bars"></i></button>
            </div>
            <div class="top-bar-right">
                <button id="routes-toggle-btn" class="menu-toggle-btn"><i class="fas fa-route"></i></button>
            </div>
        </div>

        <!-- Left Sliding Sidebar -->
        <div id="sidebar-menu-panel" class="left-sidebar">
            <div class="sidebar-header-text">
                <span class="sidebar-title">Bus Tracker in Morocco</span>
                <div class="sidebar-status-row">
                    <span class="online-indicator-dot"></span>
                    <span style="font-size: 0.8rem; color: #2ecc71; font-weight: bold;" id="sidebar-status-text">Online</span>
                </div>
            </div>
            <div class="sidebar-menu">
                <ul class="menu-list">
                    <li class="menu-list-item"><button class="menu-btn active" id="menu-home-btn"><i class="fas fa-home"></i> <span id="menu-text-home">Home</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-map-btn"><i class="fas fa-map"></i> <span id="menu-text-map">Map</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-bus-btn"><i class="fas fa-bus"></i> <span id="menu-text-bus">Bus List</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-fav-btn"><i class="fas fa-star"></i> <span id="menu-text-fav">Favorites</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-history-btn"><i class="fas fa-history"></i> <span id="menu-text-history">History</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-feedback-btn"><i class="fas fa-comment-alt"></i> <span id="menu-text-feedback">Feedback</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-notify-btn"><i class="fas fa-bell"></i> <span id="menu-text-notify">Notifications</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-settings-btn"><i class="fas fa-cog"></i> <span id="menu-text-settings">Settings</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-dark-btn"><i class="fas fa-moon"></i> <span id="menu-text-dark">Dark Mode</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-profile-btn"><i class="fas fa-user"></i> <span id="menu-text-profile">Profile</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-about-btn"><i class="fas fa-info-circle"></i> <span id="menu-text-about">About</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-contact-btn"><i class="fas fa-phone-alt"></i> <span id="menu-text-contact">Contact</span></button></li>
                    <li class="menu-list-item"><button class="menu-btn" id="menu-logout-btn" style="color: #e74c3c;"><i class="fas fa-sign-out-alt" style="color: #e74c3c;"></i> <span id="menu-text-logout">Logout</span></button></li>
                </ul>
            </div>
        </div>
        <div id="sidebar-overlay-bg" class="left-sidebar-overlay"></div>

        <!-- Floating Bottom Search Bar -->
        <div id="search-container" class="search-floating-container">
            <div class="search-input-wrapper">
                <button class="search-btn-icon"><i class="fas fa-search"></i></button>
                <input type="text" id="bus-search-input" class="search-input-field" placeholder="Search by Neighborhood, Area, Bus Number...">
                <button id="search-clear-btn" class="search-btn-icon hidden"><i class="fas fa-times"></i></button>
            </div>
            <div id="search-results" class="search-results-dropdown"></div>
        </div>

        <!-- Floating Bus Detail Card -->
        <div id="bus-detail-card" class="bus-detail-overlay-card">
            <div class="bus-card-header">
                <div class="bus-card-meta">
                    <span id="bus-card-num" class="bus-badge">Line 10</span>
                    <span id="bus-card-name" class="bus-card-title">Ait Kadif Bus</span>
                    <span id="bus-card-dest-val" class="bus-card-dest">Destination: Station 5</span>
                </div>
                <button id="close-bus-card-btn" class="close-detail-btn"><i class="fas fa-times"></i></button>
            </div>
            <div class="bus-card-stats">
                <div class="bus-stat-item">
                    <div id="bus-stat-eta" class="bus-stat-value">5 min</div>
                    <div id="bus-stat-eta-label" class="bus-stat-label">ETA</div>
                </div>
                <div class="bus-stat-item">
                    <div id="bus-stat-speed" class="bus-stat-value">38 km/h</div>
                    <div id="bus-stat-speed-label" class="bus-stat-label">Speed</div>
                </div>
                <div class="bus-stat-item">
                    <div id="bus-stat-dist" class="bus-stat-value">1.8 km</div>
                    <div id="bus-stat-dist-label" class="bus-stat-label">Distance</div>
                </div>
            </div>
            <div class="bus-card-actions">
                <button id="star-bus-route-btn" class="bus-action-btn">
                    <i class="far fa-star"></i> <span id="bus-star-btn-text">Favorite</span>
                </button>
                <div id="bus-live-coords" style="font-size: 0.75rem; color: var(--text-secondary);">30.925, -6.913</div>
            </div>
        </div>

        <div class="map-container">
            <div id="map"></div>
            
            <!-- Right-side Routes Sidebar Drawer -->
            <div id="routes-sidebar" class="routes-sidebar">
                <div class="routes-sidebar-header">
                    <h3 id="routes-sidebar-title">Bus Routes</h3>
                    <button id="routes-sidebar-close-btn" class="routes-close-btn"><i class="fas fa-times"></i></button>
                </div>
                <div class="routes-list" id="routes-list-container">
                    <button class="routes-item" data-bus="ait-kadif">
                        <div class="route-item-icon" style="background-color: #3498db;"><i class="fas fa-bus"></i></div>
                        <div class="route-item-info">
                            <span class="route-item-name">Ait Kadif Bus (Line 1)</span>
                            <span class="route-item-dest">To: Place Al Mouahidine</span>
                        </div>
                    </button>
                    <button class="routes-item" data-bus="la-fac">
                        <div class="route-item-icon" style="background-color: #2ecc71;"><i class="fas fa-bus"></i></div>
                        <div class="route-item-info">
                            <span class="route-item-name">La Fac Bus (Line 2)</span>
                            <span class="route-item-dest">To: Faculté (FPO)</span>
                        </div>
                    </button>
                    <button class="routes-item" data-bus="tabount">
                        <div class="route-item-icon" style="background-color: #e67e22;"><i class="fas fa-bus"></i></div>
                        <div class="route-item-info">
                            <span class="route-item-name">Tabount Bus (Line 3)</span>
                            <span class="route-item-dest">To: Tabount Center</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
        <div id="routes-overlay-bg" class="routes-sidebar-overlay"></div>
    </div>

    <!-- Screen 3: Driver Dashboard (Protected) -->
    <div id="driver-screen" class="screen">
        <div class="content-box driver-box">
            <h2>لوحة تحكم السائق</h2>
            <div class="driver-controls">
                
                <!-- Control A: Work Status -->
                <div class="control-item">
                    <label class="switch-label">بدء العمل</label>
                    <label class="switch">
                        <input type="checkbox" id="work-status-toggle">
                        <span class="slider round"></span>
                    </label>
                </div>

                <!-- Control B: GPS Share -->
                <div class="control-item">
                    <label class="switch-label">مشاركة الموقع الجغرافي (GPS)</label>
                    <label class="switch">
                        <input type="checkbox" id="gps-share-toggle">
                        <span class="slider round"></span>
                    </label>
                </div>

            </div>
            <button id="logout-driver" class="btn" style="background-color: #e74c3c; margin-top: 2rem;">تسجيل الخروج</button>
        </div>
    </div>

    <!-- Floating Social Buttons (Global) -->
    <div class="floating-buttons">
        <!-- Driver Access Button -->
        <button id="driver-access-btn" class="float-btn driver-portal-btn">
            <span class="btn-text">خاص بسائق</span>
            <i class="fas fa-id-card-alt"></i>
        </button>

        <!-- Instagram -->
        <a href="https://www.instagram.com/bilal.talout.33" target="_blank" class="float-btn insta-btn">
            <i class="fab fa-instagram"></i>
        </a>
        <!-- WhatsApp -->
        <a href="https://wa.me/212779985378" target="_blank" class="float-btn whatsapp-btn">
            <i class="fab fa-whatsapp"></i>
        </a>
    </div>

    <!-- Driver Login Modal -->
    <div id="driver-modal" class="modal hidden">
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h3 style="margin-bottom: 20px;">تسجيل دخول السائق</h3>
            <p style="margin-bottom: 15px;">أدخل رمز التحقق</p>
            <div class="pin-input-container">
                <input type="password" id="driver-pin" maxlength="4" placeholder="••••" autocomplete="off">
            </div>
            <p id="pin-error" class="error-msg"></p>
            <button id="verify-pin-btn" class="btn">دخول</button>
        </div>
    </div>

    <!-- PROFILE MODAL -->
    <div id="profile-modal" class="app-modal">
        <div class="app-modal-content glass-effect">
            <div class="modal-header-section">
                <h2 id="modal-title-profile">Profile Settings</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="profile-modal">&times;</button>
            </div>
            <form id="profile-edit-form">
                <div class="form-group" style="display: flex; flex-direction: column; align-items: center; margin-bottom: 1.5rem;">
                    <div class="profile-avatar-container" id="profile-edit-avatar-trigger" style="width: 100px; height: 100px; margin-bottom: 0;">
                        <img id="profile-edit-img" src="assets/logo.png" alt="Avatar">
                        <div class="profile-avatar-overlay"><i class="fas fa-camera"></i></div>
                    </div>
                    <input type="file" id="profile-edit-pic-uploader" style="display: none;" accept="image/*">
                    <small class="help-text" id="profile-pic-help-text" style="text-align: center; margin-top: 8px;">Click avatar to change photo</small>
                </div>
                <div class="form-group">
                    <label for="profile-input-name" id="profile-label-name">Full Name</label>
                    <input type="text" id="profile-input-name" required>
                </div>
                <div class="form-group">
                    <label for="profile-input-age" id="profile-label-age">Age</label>
                    <input type="number" id="profile-input-age" required>
                </div>
                <button type="submit" class="btn" id="profile-save-btn">Save Profile</button>
            </form>
        </div>
    </div>

    <!-- NOTIFICATIONS MODAL -->
    <div id="notifications-modal" class="app-modal">
        <div class="app-modal-content glass-effect">
            <div class="modal-header-section">
                <h2 id="modal-title-notifications">Notification Center</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="notifications-modal">&times;</button>
            </div>
            <div class="toggle-settings-list">
                <div class="setting-toggle-row">
                    <div>
                        <div class="setting-toggle-label" id="notify-lbl-push">Push Notifications</div>
                        <div class="setting-toggle-desc" id="notify-desc-push">Receive live tracking push messages</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="notify-toggle-push" checked>
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="setting-toggle-row">
                    <div>
                        <div class="setting-toggle-label" id="notify-lbl-arrival">Bus Arrival Alerts</div>
                        <div class="setting-toggle-desc" id="notify-desc-arrival">Alert when bus is 2 minutes away</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="notify-toggle-arrival" checked>
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="setting-toggle-row">
                    <div>
                        <div class="setting-toggle-label" id="notify-lbl-traffic">Traffic Alerts</div>
                        <div class="setting-toggle-desc" id="notify-desc-traffic">Get updates on delays and roadblocks</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="notify-toggle-traffic" checked>
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="setting-toggle-row">
                    <div>
                        <div class="setting-toggle-label" id="notify-lbl-routes">Route Changes</div>
                        <div class="setting-toggle-desc" id="notify-desc-routes">Notifications for line alterations</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="notify-toggle-routes" checked>
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="setting-toggle-row">
                    <div>
                        <div class="setting-toggle-label" id="notify-lbl-email">Email Notifications</div>
                        <div class="setting-toggle-desc" id="notify-desc-email">Get updates in email inbox</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="notify-toggle-email">
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="setting-toggle-row">
                    <div>
                        <div class="setting-toggle-label" id="notify-lbl-sound">Sound</div>
                        <div class="setting-toggle-desc" id="notify-desc-sound">Enable app audio warning triggers</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="notify-toggle-sound" checked>
                        <span class="slider round"></span>
                    </label>
                </div>
                <div class="setting-toggle-row">
                    <div>
                        <div class="setting-toggle-label" id="notify-lbl-vibration">Vibration</div>
                        <div class="setting-toggle-desc" id="notify-desc-vibration">Enable haptic triggers</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" id="notify-toggle-vibration" checked>
                        <span class="slider round"></span>
                    </label>
                </div>
            </div>
        </div>
    </div>

    <!-- SETTINGS MODAL -->
    <div id="settings-modal" class="app-modal">
        <div class="app-modal-content glass-effect">
            <div class="modal-header-section">
                <h2 id="modal-title-settings">Settings</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="settings-modal">&times;</button>
            </div>
            <div style="margin-bottom: 1.5rem;">
                <h3 id="settings-heading-lang" style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--text-primary);">Language</h3>
                <div class="language-grid">
                    <div class="lang-option-card selected" data-lang="en">
                        <div style="font-size: 1.5rem;">🇬🇧</div>
                        <div>English</div>
                    </div>
                    <div class="lang-option-card" data-lang="ar">
                        <div style="font-size: 1.5rem;">🇲🇦</div>
                        <div>العربية</div>
                    </div>
                    <div class="lang-option-card" data-lang="fr">
                        <div style="font-size: 1.5rem;">🇫🇷</div>
                        <div>Français</div>
                    </div>
                    <div class="lang-option-card" data-lang="es">
                        <div style="font-size: 1.5rem;">🇪🇸</div>
                        <div>Español</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h3 id="settings-heading-appearance" style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--text-primary);">Appearance</h3>
                <div class="language-grid" style="grid-template-columns: repeat(3, 1fr);">
                    <div class="lang-option-card selected" data-theme-val="light">
                        <div style="font-size: 1.2rem;"><i class="fas fa-sun"></i></div>
                        <div style="font-size: 0.8rem;" id="appearance-light-text">Light</div>
                    </div>
                    <div class="lang-option-card" data-theme-val="dark">
                        <div style="font-size: 1.2rem;"><i class="fas fa-moon"></i></div>
                        <div style="font-size: 0.8rem;" id="appearance-dark-text">Dark</div>
                    </div>
                    <div class="lang-option-card" data-theme-val="system">
                        <div style="font-size: 1.2rem;"><i class="fas fa-desktop"></i></div>
                        <div style="font-size: 0.8rem;" id="appearance-system-text">System</div>
                    </div>
                </div>
            </div>
            
            <div style="border-top: 1px solid var(--glass-border); padding-top: 1.5rem;">
                <h3 id="settings-heading-privacy" style="font-size: 1.1rem; margin-bottom: 0.8rem; color: var(--text-primary);">Privacy & Account</h3>
                <div class="toggle-settings-list" style="gap: 8px;">
                    <button class="btn" id="privacy-change-pass-btn" style="background-color: var(--accent-color); margin-top: 0;">Change Password</button>
                    <button class="btn" id="privacy-delete-acc-btn" style="background-color: #e74c3c; margin-top: 0;">Delete Account</button>
                    <button class="btn" id="privacy-logout-btn" style="background-color: #7f8c8d; margin-top: 0;">Logout</button>
                </div>
            </div>
        </div>
    </div>

    <!-- FEEDBACK MODAL -->
    <div id="feedback-modal" class="app-modal">
        <div class="app-modal-content glass-effect" style="text-align: center;">
            <div class="modal-header-section">
                <h2 id="modal-title-feedback" style="margin: 0; text-align: left;">Send Feedback</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="feedback-modal">&times;</button>
            </div>
            
            <!-- Checkmark Success Container -->
            <div id="feedback-success-checkmark-box" class="success-checkmark">
                <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52" style="width:100%; height:100%;">
                    <circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                    <path class="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                </svg>
            </div>
            
            <form id="feedback-submit-form">
                <div class="rating-stars-container">
                    <i class="fas fa-star rating-star" data-rating="1"></i>
                    <i class="fas fa-star rating-star" data-rating="2"></i>
                    <i class="fas fa-star rating-star" data-rating="3"></i>
                    <i class="fas fa-star rating-star" data-rating="4"></i>
                    <i class="fas fa-star rating-star" data-rating="5"></i>
                </div>
                
                <div class="form-group" style="text-align: left;">
                    <label for="feedback-category" id="feedback-label-category">Category</label>
                    <select id="feedback-category" required>
                        <option value="General" id="feedback-opt-general">General Feedback</option>
                        <option value="Bug" id="feedback-opt-bug">Report a Bug</option>
                        <option value="Suggestion" id="feedback-opt-suggest">Feature Suggestion</option>
                        <option value="Route" id="feedback-opt-route">Incorrect Route / Stops</option>
                        <option value="Other" id="feedback-opt-other">Other</option>
                    </select>
                </div>
                
                <div class="form-group" style="text-align: left;">
                    <label for="feedback-message" id="feedback-label-message">Message</label>
                    <textarea id="feedback-message" required rows="4" style="width: 100%; padding: 0.8rem; border-radius: 12px; border: 1px solid #ddd; resize: none; font-family: inherit; font-size: 1rem;" placeholder="Tell us about your experience..."></textarea>
                </div>
                
                <button type="submit" class="btn" id="feedback-send-btn" style="margin-top: 1rem;">Send Feedback</button>
            </form>
        </div>
    </div>

    <!-- ABOUT MODAL -->
    <div id="about-modal" class="app-modal">
        <div class="app-modal-content glass-effect" style="text-align: center;">
            <div class="modal-header-section">
                <h2 id="modal-title-about" style="margin: 0; width: 100%; text-align: left;">About App</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="about-modal">&times;</button>
            </div>
            <div style="font-size: 4rem; color: var(--accent-color); margin-bottom: 1rem;">
                <i class="fas fa-bus-alt"></i>
            </div>
            <h3 style="margin-bottom: 0.25rem;">Bus Tracker in Morocco</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">Version 1.0</p>
            
            <p style="font-size: 0.85rem; line-height: 1.5; color: var(--text-secondary);" id="about-app-desc">Track public transportation in real time. Access bus positions, schedules, estimates, and route structures across Ouarzazate and Morocco cities.</p>
        </div>
    </div>

    <!-- CONTACT MODAL -->
    <div id="contact-modal" class="app-modal">
        <div class="app-modal-content glass-effect">
            <div class="modal-header-section">
                <h2 id="modal-title-contact">Contact Us</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="contact-modal">&times;</button>
            </div>
            <p id="contact-intro-text" style="margin-bottom: 1.5rem; font-size: 0.95rem;">For questions, support, or developer outreach, contact Bilal Talout:</p>
            <div class="list-ui-container">
                <a href="mailto:bilal.talout.dev@gmail.com" class="list-ui-card" style="text-decoration: none; color: inherit;">
                    <div class="list-card-details">
                        <span class="list-card-title">Email</span>
                        <span class="list-card-subtitle">bilal.talout.dev@gmail.com</span>
                    </div>
                    <div class="list-card-actions"><i class="fas fa-envelope" style="color: #3498db; font-size: 1.2rem;"></i></div>
                </a>
                <a href="tel:+212779985378" class="list-ui-card" style="text-decoration: none; color: inherit;">
                    <div class="list-card-details">
                        <span class="list-card-title">Phone</span>
                        <span class="list-card-subtitle">+212 779-985378</span>
                    </div>
                    <div class="list-card-actions"><i class="fas fa-phone" style="color: #2ecc71; font-size: 1.2rem;"></i></div>
                </a>
                <a href="https://bilaltalout.dev" target="_blank" class="list-ui-card" style="text-decoration: none; color: inherit;">
                    <div class="list-card-details">
                        <span class="list-card-title">Website</span>
                        <span class="list-card-subtitle">bilaltalout.dev</span>
                    </div>
                    <div class="list-card-actions"><i class="fas fa-globe" style="color: #9b59b6; font-size: 1.2rem;"></i></div>
                </a>
                <a href="https://facebook.com/bilal.talout.33" target="_blank" class="list-ui-card" style="text-decoration: none; color: inherit;">
                    <div class="list-card-details">
                        <span class="list-card-title">Facebook</span>
                        <span class="list-card-subtitle">bilal.talout.33</span>
                    </div>
                    <div class="list-card-actions"><i class="fab fa-facebook" style="color: #3b5998; font-size: 1.2rem;"></i></div>
                </a>
                <a href="https://www.instagram.com/bilal.talout.33" target="_blank" class="list-ui-card" style="text-decoration: none; color: inherit;">
                    <div class="list-card-details">
                        <span class="list-card-title">Instagram</span>
                        <span class="list-card-subtitle">@bilal.talout.33</span>
                    </div>
                    <div class="list-card-actions"><i class="fab fa-instagram" style="color: #e1306c; font-size: 1.2rem;"></i></div>
                </a>
                <a href="https://wa.me/212779985378" target="_blank" class="list-ui-card" style="text-decoration: none; color: inherit;">
                    <div class="list-card-details">
                        <span class="list-card-title">WhatsApp</span>
                        <span class="list-card-subtitle">+212 779-985378</span>
                    </div>
                    <div class="list-card-actions"><i class="fab fa-whatsapp" style="color: #25D366; font-size: 1.2rem;"></i></div>
                </a>
                <a href="https://github.com/bilal-talout" target="_blank" class="list-ui-card" style="text-decoration: none; color: inherit;">
                    <div class="list-card-details">
                        <span class="list-card-title">GitHub</span>
                        <span class="list-card-subtitle">github.com/bilal-talout</span>
                    </div>
                    <div class="list-card-actions"><i class="fab fa-github" style="color: var(--text-primary); font-size: 1.2rem;"></i></div>
                </a>
            </div>
        </div>
    </div>

    <!-- FAVORITES MODAL -->
    <div id="favorites-modal" class="app-modal">
        <div class="app-modal-content glass-effect">
            <div class="modal-header-section">
                <h2 id="modal-title-favorites">Starred Routes</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="favorites-modal">&times;</button>
            </div>
            <div id="favorites-list-container" class="list-ui-container">
                <!-- Dynamic favorites list here -->
            </div>
        </div>
    </div>

    <!-- HISTORY MODAL -->
    <div id="history-modal" class="app-modal">
        <div class="app-modal-content glass-effect">
            <div class="modal-header-section">
                <h2 id="modal-title-history">Recent Search History</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="history-modal">&times;</button>
            </div>
            <div id="history-list-container" class="list-ui-container">
                <!-- Dynamic history list here -->
            </div>
        </div>
    </div>

    <!-- BUS LIST MODAL -->
    <div id="bus-list-modal" class="app-modal">
        <div class="app-modal-content glass-effect">
            <div class="modal-header-section">
                <h2 id="modal-title-bus-list">All Bus Lines</h2>
                <button class="modal-close-icon-btn close-modal-btn" data-modal="bus-list-modal">&times;</button>
            </div>
            <div id="bus-list-container" class="list-ui-container">
                <!-- Dynamic bus list here -->
            </div>
        </div>
    </div>
    `;

    document.getElementById('app').innerHTML = appHTML;
    attachEventListeners();
    attachDriverEventListeners();
}

function attachDriverEventListeners() {
    const driverBtn = document.getElementById('driver-access-btn');
    const modal = document.getElementById('driver-modal');
    const closeModal = document.querySelector('.close-modal');
    const verifyBtn = document.getElementById('verify-pin-btn');
    const pinInput = document.getElementById('driver-pin');
    const errorMsg = document.getElementById('pin-error');
    const logoutBtn = document.getElementById('logout-driver');

    // Open Modal
    driverBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        pinInput.value = '';
        errorMsg.textContent = '';
        pinInput.focus();
    });

    // Close Modal
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Verify PIN
    const verifyPin = () => {
        const pin = pinInput.value;
        if (pin === "0001") {
            // Correct logic
            modal.classList.add('hidden');
            switchScreen(getActiveScreenId(), 'driver-screen');
        } else {
            // Incorrect logic
            errorMsg.textContent = "الرمز خاطئ"; // Wrong PIN
            pinInput.value = '';
            pinInput.focus();
        }
    };

    verifyBtn.addEventListener('click', verifyPin);

    // Allow Enter key to submit
    pinInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            verifyPin();
        }
    });

    // Logout logic
    logoutBtn.addEventListener('click', () => {
        switchScreen('driver-screen', 'form-screen'); // Or map-screen depending on flow
    });

    // Toggle Logic (State Management)
    const workToggle = document.getElementById('work-status-toggle');
    const gpsToggle = document.getElementById('gps-share-toggle');

    workToggle.addEventListener('change', (e) => {
        console.log("Work Status:", e.target.checked ? "Active" : "Inactive");
        // State management logic here
    });

    gpsToggle.addEventListener('change', (e) => {
        console.log("GPS Share:", e.target.checked ? "Broadcasting" : "Stopped");
        // State management logic here
    });
}

function getActiveScreenId() {
    const screens = document.querySelectorAll('.screen');
    for (let screen of screens) {
        if (screen.classList.contains('active')) return screen.id;
    }
    return 'form-screen'; // Default fallback
}



// -------------------- SUPABASE INTEGRATION --------------------
const SUPABASE_URL = 'https://xebeprvhjaaloawvurpw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_BNdIQekw8xwLAey3xm_I8w_DbqQeD_s';

// Initialize Supabase Client
const supabaseLib = window.supabase || window.Supabase;
const supabaseClient = supabaseLib ? supabaseLib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

if (!supabaseClient) {
    console.error('Supabase client failed to initialize. Script not loaded?');
} else {
    console.log('Supabase client initialized.');
    subscribeToCars();

    // Listen for Auth changes
    supabaseClient.auth.onAuthStateChange((event, session) => {
        console.log("Auth Event:", event, session);
        currentSession = session;

        if (event === 'PASSWORD_RECOVERY') {
            isRecoveringPassword = true;
            // Switch to reset screen immediately if landing page is gone
            const landingScreen = document.getElementById('landing-screen');
            if (!landingScreen || landingScreen.style.display === 'none') {
                switchScreen(getActiveScreenId(), 'reset-password-screen');
            }
        } else if (event === 'SIGNED_OUT') {
            currentSession = null;
            userData = {};
            // If landing page is gone, route to login screen
            const landingScreen = document.getElementById('landing-screen');
            if (!landingScreen || landingScreen.style.display === 'none') {
                switchScreen(getActiveScreenId(), 'login-screen');
            }
        } else if (event === 'SIGNED_IN' || event === 'USER_UPDATED') {
            // User is signed in.
            // Check if profile details are present
            const user = session.user;
            const meta = user.user_metadata || {};

            if (meta.name && meta.age && meta.gender && meta.school) {
                userData = {
                    name: meta.name,
                    age: meta.age,
                    gender: meta.gender,
                    school: meta.school
                };
                const welcomeEl = document.getElementById('welcome-msg');
                if (welcomeEl) welcomeEl.textContent = `Welcome, ${userData.name}`;

                const landingScreen = document.getElementById('landing-screen');
                if (!landingScreen || landingScreen.style.display === 'none') {
                    switchScreen(getActiveScreenId(), 'map-screen');
                    setTimeout(initMap, 500);
                    setTimeout(initAppLogic, 500);
                }
            } else {
                // Profile details missing (e.g. signed in via Google/OTP for first time)
                // Redirect to details form!
                const landingScreen = document.getElementById('landing-screen');
                if (!landingScreen || landingScreen.style.display === 'none') {
                    const nameInput = document.getElementById('name');
                    if (nameInput && !nameInput.value) {
                        nameInput.value = meta.name || meta.full_name || '';
                    }
                    switchScreen(getActiveScreenId(), 'form-screen');
                }
            }
        }
    });
}

/**
 * Updates the car location in Supabase 'bilal bus' table.
 */
async function updateCarLocation(id, lat, lng, speed) {
    if (!supabaseClient) return;

    try {
        const { data, error } = await supabaseClient
            .from('bilal bus')
            .upsert({
                id: id,
                latitude: lat,
                longitude: lng,
                speed: speed,
                updated_at: new Date().toISOString()
            })
            .select();

        if (error) throw error;
        console.log('Car location updated:', data);
    } catch (err) {
        console.error('Error updating car location:', err.message);
    }
}

/**
 * Subscribes to real-time changes in the 'bilal bus' table.
 */
function subscribeToCars() {
    if (!supabaseClient) return;

    supabaseClient
        .channel('bilal-bus-channel')
        .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'bilal bus' },
            (payload) => {
                console.log('Real-time update received:', payload);
            }
        )
        .subscribe((status) => {
            console.log('Supabase subscription status:', status);
        });
}

// -------------------- GLOBAL VARIABLES --------------------
let map;
let userData = {};
let currentRoute = null;
let currentBusMarker = null;
let animationInterval = null;
let currentSession = null;
let isRecoveringPassword = false;
let allRouteLines = {};
let roadGeometryCache = {};

// -------------------- SWITCH SCREEN FUNCTION --------------------
function switchScreen(hideId, showId) {
    const hideEl = document.getElementById(hideId);
    const showEl = document.getElementById(showId);
    if (hideEl) hideEl.classList.remove("active");
    if (showEl) showEl.classList.add("active");
}

// -------------------- ATTACH LISTENERS --------------------
function attachEventListeners() {
    // User Form
    const userForm = document.getElementById('user-form');
    if (userForm) {
        userForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            userData = {
                name: document.getElementById('name').value,
                age: document.getElementById('age').value
            };

            // Save locally
            localStorage.setItem('local_user_profile', JSON.stringify(userData));

            // Set welcome message and update profile variables
            loadLocalProfile();

            switchScreen('form-screen', 'map-screen');
            setTimeout(initMap, 500);
            setTimeout(initAppLogic, 500);
        });
    }

    // Bus button click
    document.querySelectorAll('.bus-item').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.bus-item').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            showBusRoute(button.dataset.bus);
        });
    });

    // Navigation Links
    const goForgotBtn = document.getElementById('go-forgot-btn');
    if (goForgotBtn) {
        goForgotBtn.addEventListener('click', (e) => {
            e.preventDefault();
            switchScreen('login-screen', 'forgot-password-screen');
        });
    }

    const goRegisterBtn = document.getElementById('go-register-btn');
    if (goRegisterBtn) {
        goRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            switchScreen('login-screen', 'register-screen');
        });
    }

    const goLoginBtn = document.getElementById('go-login-btn');
    if (goLoginBtn) {
        goLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            switchScreen('register-screen', 'login-screen');
        });
    }

    const forgotBackLoginBtn = document.getElementById('forgot-back-login-btn');
    if (forgotBackLoginBtn) {
        forgotBackLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            switchScreen('forgot-password-screen', 'login-screen');
        });
    }

    // Tabs for Email vs Phone Login
    const tabEmail = document.getElementById('tab-email');
    const tabPhone = document.getElementById('tab-phone');
    const emailForm = document.getElementById('email-login-form');
    const phoneForm = document.getElementById('phone-login-form');

    if (tabEmail && tabPhone && emailForm && phoneForm) {
        tabEmail.addEventListener('click', () => {
            tabEmail.classList.add('active');
            tabPhone.classList.remove('active');
            emailForm.classList.add('active');
            phoneForm.classList.remove('active');
        });

        tabPhone.addEventListener('click', () => {
            tabPhone.classList.add('active');
            tabEmail.classList.remove('active');
            phoneForm.classList.add('active');
            emailForm.classList.remove('active');
        });
    }

    // Email & Password Login Form
    const emailLoginForm = document.getElementById('email-login-form');
    const emailError = document.getElementById('login-email-error');
    if (emailLoginForm && emailError) {
        emailLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            emailError.textContent = '';

            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            const remember = document.getElementById('login-remember').checked;

            // Validations
            if (!email || !password) {
                emailError.textContent = 'Please fill in all fields.';
                return;
            }
            if (password.length < 6) {
                emailError.textContent = 'Password must be at least 6 characters.';
                return;
            }

            if (!supabaseClient) {
                emailError.textContent = 'Supabase client is not loaded.';
                return;
            }

            // Set remember me flag
            localStorage.setItem('auth_remember_me', remember ? 'true' : 'false');

            const { data, error } = await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

            if (error) {
                emailError.textContent = error.message;
            }
        });
    }

    // Registration Form
    const registerForm = document.getElementById('register-form');
    const regError = document.getElementById('register-error');
    const regSuccess = document.getElementById('register-success');
    if (registerForm && regError && regSuccess) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            regError.textContent = '';
            regSuccess.textContent = '';

            const name = document.getElementById('reg-name').value.trim();
            const age = document.getElementById('reg-age').value.trim();
            const gender = document.getElementById('reg-gender').value;
            const school = document.getElementById('reg-school').value;
            const email = document.getElementById('reg-email').value.trim();
            const password = document.getElementById('reg-password').value;
            const confirmPassword = document.getElementById('reg-confirm-password').value;

            // Validations
            if (!name || !age || !gender || !school || !email || !password || !confirmPassword) {
                regError.textContent = 'Please fill in all fields.';
                return;
            }
            if (password.length < 6) {
                regError.textContent = 'Password must be at least 6 characters.';
                return;
            }
            if (password !== confirmPassword) {
                regError.textContent = 'Passwords do not match.';
                return;
            }

            if (!supabaseClient) {
                regError.textContent = 'Supabase client is not loaded.';
                return;
            }

            const { data, error } = await supabaseClient.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        name,
                        age: parseInt(age),
                        gender,
                        school
                    }
                }
            });

            if (error) {
                regError.textContent = error.message;
            } else {
                if (data.session) {
                    regSuccess.textContent = 'Registration successful! Logging in...';
                } else {
                    regSuccess.textContent = 'Registration successful! Please check your email for a confirmation link.';
                    registerForm.reset();
                    setTimeout(() => {
                        switchScreen('register-screen', 'login-screen');
                    }, 5000);
                }
            }
        });
    }

    // Forgot Password Form
    const forgotPasswordForm = document.getElementById('forgot-password-form');
    const forgotError = document.getElementById('forgot-error');
    const forgotSuccess = document.getElementById('forgot-success');
    if (forgotPasswordForm && forgotError && forgotSuccess) {
        forgotPasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            forgotError.textContent = '';
            forgotSuccess.textContent = '';

            const email = document.getElementById('forgot-email').value.trim();
            if (!email) {
                forgotError.textContent = 'Please enter your email.';
                return;
            }

            if (!supabaseClient) {
                forgotError.textContent = 'Supabase client is not loaded.';
                return;
            }

            const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + window.location.pathname
            });

            if (error) {
                forgotError.textContent = error.message;
            } else {
                forgotSuccess.textContent = 'Password reset email sent! Check your inbox.';
                document.getElementById('forgot-email').value = '';
            }
        });
    }

    // Reset Password Form
    const resetPasswordForm = document.getElementById('reset-password-form');
    const resetError = document.getElementById('reset-error');
    const resetSuccess = document.getElementById('reset-success');
    if (resetPasswordForm && resetError && resetSuccess) {
        resetPasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            resetError.textContent = '';
            resetSuccess.textContent = '';

            const password = document.getElementById('reset-password').value;
            const confirmPassword = document.getElementById('reset-confirm-password').value;

            if (!password || !confirmPassword) {
                resetError.textContent = 'Please fill in all fields.';
                return;
            }
            if (password.length < 6) {
                resetError.textContent = 'Password must be at least 6 characters.';
                return;
            }
            if (password !== confirmPassword) {
                resetError.textContent = 'Passwords do not match.';
                return;
            }

            if (!supabaseClient) {
                resetError.textContent = 'Supabase client is not loaded.';
                return;
            }

            const { error } = await supabaseClient.auth.updateUser({
                password: password
            });

            if (error) {
                resetError.textContent = error.message;
            } else {
                resetSuccess.textContent = 'Password reset successful! Redirecting to login...';
                resetPasswordForm.reset();
                setTimeout(() => {
                    switchScreen('reset-password-screen', 'login-screen');
                }, 3000);
            }
        });
    }

    // Phone OTP Flow
    const phoneLoginForm = document.getElementById('phone-login-form');
    const sendOtpBtn = document.getElementById('send-otp-btn');
    const verifyOtpBtn = document.getElementById('verify-otp-btn');
    const otpContainer = document.getElementById('otp-container');
    const phoneInput = document.getElementById('login-phone');
    const otpInput = document.getElementById('login-otp');
    const phoneError = document.getElementById('login-phone-error');

    let phoneNumFormatted = '';

    if (sendOtpBtn && verifyOtpBtn && phoneLoginForm && phoneError && otpContainer && phoneInput && otpInput) {
        sendOtpBtn.addEventListener('click', async () => {
            phoneError.textContent = '';
            const rawPhone = phoneInput.value.trim();

            let cleanPhone = rawPhone;
            if (cleanPhone.startsWith('0')) {
                cleanPhone = cleanPhone.substring(1);
            }

            if (!cleanPhone || isNaN(cleanPhone) || cleanPhone.length < 8) {
                phoneError.textContent = 'Please enter a valid phone number.';
                return;
            }

            phoneNumFormatted = '+212' + cleanPhone;

            if (!supabaseClient) {
                phoneError.textContent = 'Supabase client is not loaded.';
                return;
            }

            sendOtpBtn.disabled = true;
            sendOtpBtn.textContent = 'Sending...';

            const { data, error } = await supabaseClient.auth.signInWithOtp({
                phone: phoneNumFormatted
            });

            if (error) {
                phoneError.textContent = error.message;
                sendOtpBtn.disabled = false;
                sendOtpBtn.textContent = 'Send OTP';
            } else {
                phoneError.textContent = '';
                otpContainer.classList.remove('hidden');
                sendOtpBtn.classList.add('hidden');
                verifyOtpBtn.classList.remove('hidden');
                phoneInput.disabled = true;
                otpInput.focus();
            }
        });

        phoneLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            phoneError.textContent = '';

            const otpCode = otpInput.value.trim();
            if (!otpCode || otpCode.length !== 6 || isNaN(otpCode)) {
                phoneError.textContent = 'Please enter a 6-digit verification code.';
                return;
            }

            if (!supabaseClient) {
                phoneError.textContent = 'Supabase client is not loaded.';
                return;
            }

            verifyOtpBtn.disabled = true;
            verifyOtpBtn.textContent = 'Verifying...';

            const { data, error } = await supabaseClient.auth.verifyOtp({
                phone: phoneNumFormatted,
                token: otpCode,
                type: 'sms'
            });

            if (error) {
                phoneError.textContent = error.message;
                verifyOtpBtn.disabled = false;
                verifyOtpBtn.textContent = 'Verify & Login';
            }
        });
    }

    // Google Sign-In
    const googleBtn = document.getElementById('google-signin-btn');
    if (googleBtn) {
        googleBtn.addEventListener('click', async () => {
            if (!supabaseClient) {
                alert('Supabase client is not loaded.');
                return;
            }

            localStorage.setItem('auth_remember_me', 'true');

            const { data, error } = await supabaseClient.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin + window.location.pathname
                }
            });

            if (error) {
                alert('Google Sign-In Error: ' + error.message);
            }
        });
    }

    // User Logout
    const logoutUserBtn = document.getElementById('logout-user-btn');
    if (logoutUserBtn) {
        logoutUserBtn.addEventListener('click', async () => {
            if (supabaseClient) {
                const { error } = await supabaseClient.auth.signOut();
                if (error) console.error("Error signing out:", error.message);
            }
        });
    }

    // Session persistence unload logic
    window.addEventListener('beforeunload', () => {
        if (localStorage.getItem('auth_remember_me') === 'false' && supabaseClient) {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith('sb-')) {
                    localStorage.removeItem(key);
                }
            }
            localStorage.removeItem('auth_remember_me');
        }
    });
}

// -------------------- BUS ROUTES --------------------
const busRoutes = {
    "ait-kadif": {
        name: "Ait Kadif Bus",
        number: "1",
        color: "#3498db",
        destination: "Place Al Mouahidine",
        eta: "5 min",
        speed: "32 km/h",
        distance: "2.0 km",
        keywords: ["ait kadif", "kadif", "quartier", "hay ait kadif"],
        route: [
            [30.9405, -6.9280], // Start: Ait Kadif
            [30.9350, -6.9220],
            [30.9285, -6.9175], // Gare Routiere
            [30.9250, -6.9140],
            [30.9205, -6.9115]  // Place Al Mouahidine
        ],
        stops: [
            { name: "Ait Kadif Terminus", coords: [30.9405, -6.9280], time: "0 min" },
            { name: "Gare Routière", coords: [30.9285, -6.9175], time: "10 min" },
            { name: "Place Al Mouahidine", coords: [30.9205, -6.9115], time: "20 min" }
        ],
        mainStation: { name: "Central Station", coords: [30.9205, -6.9115] }
    },
    "la-fac": {
        name: "La Fac Bus",
        number: "2",
        color: "#2ecc71",
        destination: "Faculté (FPO)",
        eta: "8 min",
        speed: "38 km/h",
        distance: "2.8 km",
        keywords: ["la fac", "faculte", "fpo", "universite", "hay al qouds", "route marrakech"],
        route: [
            [30.9205, -6.9115], // Center (Place Al Mouahidine)
            [30.9280, -6.9200], // Avenue Mohammed V
            [30.9350, -6.9300], // Route de Marrakech
            [30.9400, -6.9380], // Hay Al Qouds
            [30.9443, -6.9407]  // Terminus: Faculté (FPO)
        ],
        stops: [
            { name: "Place Al Mouahidine", coords: [30.9205, -6.9115], time: "0 min" },
            { name: "Gare Routière (CTM)", coords: [30.9280, -6.9200], time: "5 min" },
            { name: "Faculté (FPO)", coords: [30.9443, -6.9407], time: "15 min" }
        ],
        mainStation: { name: "Place Al Mouahidine", coords: [30.9205, -6.9115] }
    },
    "tabount": {
        name: "Tabount Bus",
        number: "3",
        color: "#e67e22",
        destination: "Tabount Center",
        eta: "12 min",
        speed: "28 km/h",
        distance: "1.8 km",
        keywords: ["tabount", "pont", "oued", "bridge", "poste", "center post"],
        route: [
            [30.9205, -6.9115], // Center
            [30.9175, -6.9140], // Towards Bridge
            [30.9140, -6.9160], // Bridge
            [30.9100, -6.9180],
            [30.9080, -6.9220]  // Tabount Center
        ],
        stops: [
            { name: "Center Post Office", coords: [30.9205, -6.9115], time: "0 min" },
            { name: "Oued Bridge", coords: [30.9140, -6.9160], time: "5 min" },
            { name: "Tabount Center", coords: [30.9080, -6.9220], time: "12 min" }
        ],
        mainStation: { name: "Tabount Terminal", coords: [30.9080, -6.9220] }
    }
};

let currentLayers = [];

// -------------------- INIT MAP --------------------
function initMap() {
    if (map) {
        setTimeout(() => {
            map.invalidateSize();
        }, 100);
        return; // Prevent re-initialization
    }

    map = L.map('map').setView([30.9250, -6.9130], 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    // Add Tracking Status Control
    const statusControl = L.control({ position: 'topright' });
    statusControl.onAdd = function () {
        const div = L.DomUtil.create('div', 'tracking-status');
        div.innerHTML = `
            <div class="status-box">
                <span class="signal-icon">📡</span>
                <span class="status-text">Live: <span class="status-online">Online</span></span>
                <div class="signal-waves">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        return div;
    };
    statusControl.addTo(map);

    // User location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            L.marker([position.coords.latitude, position.coords.longitude], {
                icon: L.icon({
                    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
                    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                    iconSize: [25, 41],
                    iconAnchor: [12, 41],
                    popupAnchor: [1, -34],
                    shadowSize: [41, 41]
                })
            }).addTo(map).bindPopup("<b>You are here</b>").openPopup();
        });
    }

    // Load and draw all routes simultaneously
    setTimeout(drawAllRoutes, 200);
}

// -------------------- OSRM ROUTING SERVICE --------------------
async function getRoadGeometry(waypoints) {
    if (!waypoints || waypoints.length < 2) return waypoints;

    // Format coordinates for OSRM (Lon,Lat)
    const coordinates = waypoints.map(pt => `${pt[1]},${pt[0]}`).join(';');
    const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.code === 'Ok' && data.routes.length > 0) {
            // OSRM returns [lon, lat], we need [lat, lon] for Leaflet
            return data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
        }
    } catch (error) {
        console.warn("Routing API failed, falling back to straight lines:", error);
    }
    // Fallback to straight lines if API fails
    return waypoints;
}

async function getCachedRoadGeometry(busId, waypoints) {
    if (roadGeometryCache[busId]) {
        return roadGeometryCache[busId];
    }
    const geom = await getRoadGeometry(waypoints);
    roadGeometryCache[busId] = geom;
    return geom;
}

async function drawAllRoutes() {
    for (const [busId, bus] of Object.entries(busRoutes)) {
        const path = await getCachedRoadGeometry(busId, bus.route);
        if (allRouteLines[busId]) {
            map.removeLayer(allRouteLines[busId]);
        }
        allRouteLines[busId] = L.polyline(path, {
            color: bus.color,
            weight: 5,
            opacity: 0.6
        }).addTo(map);

        allRouteLines[busId].on('click', () => {
            selectBus(busId);
        });
    }
}

// -------------------- SHOW BUS ROUTE --------------------
async function showBusRoute(busId) {
    // Clear previous layers
    currentLayers.forEach(layer => map.removeLayer(layer));
    currentLayers = [];

    if (currentRoute) {
        // We will manage visibility inside allRouteLines instead of deleting active line
        currentRoute = null;
    }
    if (currentBusMarker) map.removeLayer(currentBusMarker);
    if (animationInterval) clearInterval(animationInterval);

    // Hide all other routes on map, style active route
    for (const [id, line] of Object.entries(allRouteLines)) {
        if (id === busId) {
            line.setStyle({ opacity: 0.9, weight: 7 });
            if (!map.hasLayer(line)) line.addTo(map);
        } else {
            map.removeLayer(line);
        }
    }

    const bus = busRoutes[busId];

    // Fetch geometry (from cache)
    const roadPath = await getCachedRoadGeometry(busId, bus.route);

    // Set currentRoute
    currentRoute = allRouteLines[busId];

    // 1. Main Station Marker
    const mainStationIcon = L.divIcon({
        html: `<div class="main-station-marker">⭐</div>`,
        className: 'custom-div-icon',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });
    const mainStation = L.marker(bus.mainStation.coords, { icon: mainStationIcon })
        .bindPopup(`<b>${bus.mainStation.name}</b><br>Main Station`)
        .addTo(map);
    currentLayers.push(mainStation);

    // 2. Bus Stops with Arrival Time
    bus.stops.forEach(stop => {
        // Stop Marker
        const stopIcon = L.divIcon({
            html: `<div class="stop-pin">📍</div>`,
            className: 'custom-div-icon',
            iconSize: [30, 30],
            iconAnchor: [15, 30]
        });
        const stopMarker = L.marker(stop.coords, { icon: stopIcon })
            .bindPopup(`<b>${stop.name}</b>`)
            .addTo(map);
        currentLayers.push(stopMarker);

        // Arrival Time Label
        const timeIcon = L.divIcon({
            html: `<div class="time-badge">⏱ ${stop.time}</div>`,
            className: 'time-label-icon',
            iconSize: [60, 20],
            iconAnchor: [30, -10]
        });
        const timeLabel = L.marker(stop.coords, { icon: timeIcon, interactive: false }).addTo(map);
        currentLayers.push(timeLabel);
    });

    if (currentRoute) {
        map.fitBounds(currentRoute.getBounds(), { padding: [50, 50] });
    }

    // 3. Moving Bus Icon
    const busIcon = L.divIcon({
        html: '🚌',
        className: 'bus-markerbox',
        iconSize: [40, 40],
        iconAnchor: [20, 20]
    });

    animateBusWithTrail(roadPath, busIcon, bus.name, bus.color);
}

// -------------------- BUS ANIMATION --------------------
function animateBusWithTrail(route, icon, busName, color) {
    let currentIndex = 0;
    let nextIndex = 1;
    let progress = 0;

    // Calculate speed based on route complexity
    // More points = smaller segments = faster step needs to be relative to segment length?
    // Actually, simply ensuring total time is consistent:
    // With OSRM, segments are very short. We need a higher step per tick to move visibly.
    // Base step logic: Target loop time approx 30-40 seconds
    const totalPoints = route.length;
    let step = 0.05; // Default for straight lines (few points)

    if (totalPoints > 20) {
        step = 0.2; // Move 20% of a segment per tick. 
    }

    const intervalTime = 50;

    currentBusMarker = L.marker(route[0], { icon })
        .addTo(map)
        .bindPopup(`<b>${busName}</b><br>En Route`);

    // Trail effect
    let busTrail = L.polyline([route[0]], {
        color: color,
        weight: 4,
        opacity: 0.4,
        dashArray: '5, 10'
    }).addTo(map);
    currentLayers.push(busTrail); // Add trail to cleanup list

    animationInterval = setInterval(() => {
        const lat = route[currentIndex][0] + (route[nextIndex][0] - route[currentIndex][0]) * progress;
        const lng = route[currentIndex][1] + (route[nextIndex][1] - route[currentIndex][1]) * progress;

        const newPos = [lat, lng];
        currentBusMarker.setLatLng(newPos);

        // Optional: Smooth Pan only if out of bounds (better UX than always panning)
        if (!map.getBounds().contains(newPos)) {
            map.panTo(newPos, { animate: true, duration: 0.5 });
        }

        const trailPoints = busTrail.getLatLngs();
        trailPoints.push(newPos);
        if (trailPoints.length > 20) trailPoints.shift(); // Keep trail short
        busTrail.setLatLngs(trailPoints);

        progress += step;

        if (progress >= 1) {
            progress = 0;
            currentIndex = nextIndex;
            nextIndex = (nextIndex + 1) % route.length;
        }
    }, intervalTime);
}

// -------------------- LOCAL PROFILE UTILS --------------------
function loadLocalProfile() {
    const profileStr = localStorage.getItem('local_user_profile');
    if (profileStr) {
        try {
            const profile = JSON.parse(profileStr);
            userData = profile;

            // Update Sidebar Name
            const nameEl = document.getElementById('sidebar-profile-name');
            if (nameEl) nameEl.textContent = profile.name || 'Bilal Talout';

            // Update Sidebar Image
            const imgEl = document.getElementById('sidebar-profile-img');
            const editImgEl = document.getElementById('profile-edit-img');
            if (profile.avatar) {
                if (imgEl) imgEl.src = profile.avatar;
                if (editImgEl) editImgEl.src = profile.avatar;
            } else {
                if (imgEl) imgEl.src = 'assets/logo.png';
                if (editImgEl) editImgEl.src = 'assets/logo.png';
            }
        } catch (e) {
            console.error("Error parsing local profile:", e);
        }
    }
}

// -------------------- LANDING SEQUENCE --------------------
function handleLandingSequence() {
    const landingScreen = document.getElementById('landing-screen');
    const getStartedBtn = document.getElementById('get-started-btn');

    if (landingScreen && getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            landingScreen.classList.add('hidden-intro');

            setTimeout(() => {
                landingScreen.style.display = 'none';

                // Route to correct screen
                const profileStr = localStorage.getItem('local_user_profile');
                const activeId = getActiveScreenId();
                if (profileStr) {
                    loadLocalProfile();
                    switchScreen(activeId, 'map-screen');
                    setTimeout(initMap, 500);
                    setTimeout(initAppLogic, 500);
                } else {
                    switchScreen(activeId, 'form-screen');
                }
            }, 1000);
        });
    }
}

// -------------------- THEME & APPEARANCE --------------------
function applyTheme(theme) {
    localStorage.setItem('app_theme', theme);
    const body = document.body;

    // Select correct settings card
    document.querySelectorAll('[data-theme-val]').forEach(card => {
        if (card.dataset.themeVal === theme) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    });

    if (theme === 'dark') {
        body.classList.add('dark-theme');
    } else if (theme === 'light') {
        body.classList.remove('dark-theme');
    } else if (theme === 'system') {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            body.classList.add('dark-theme');
        } else {
            body.classList.remove('dark-theme');
        }
    }
}

// -------------------- TRANSLATIONS SYSTEM --------------------
const translations = {
    en: {
        "sidebar-app-title": "Bus Tracker in Morocco",
        "routes-sidebar-title": "Bus Routes",
        "splash-title-text": "BUS TRACKER IN MOROCCO",
        "splash-subtitle-text": "Track your bus in real time across Morocco.",
        "splash-btn-text": "Get Started",
        "onboarding-title": "User Registration",
        "onboarding-subtitle": "Please enter your profile details to continue",
        "onboarding-lbl-name": "Full Name",
        "onboarding-lbl-age": "Age",
        "onboarding-save-btn": "Get Started",
        "sidebar-profile-role": "Developer",
        "sidebar-status-text": "Online",
        "menu-text-home": "Home",
        "menu-text-map": "Map",
        "menu-text-bus": "Bus List",
        "menu-text-fav": "Favorites",
        "menu-text-history": "History",
        "menu-text-feedback": "Feedback",
        "menu-text-notify": "Notifications",
        "menu-text-settings": "Settings",
        "menu-text-dark": "Dark Mode",
        "menu-text-profile": "Profile",
        "menu-text-about": "About",
        "menu-text-contact": "Contact",
        "menu-text-logout": "Logout",
        "modal-title-profile": "Profile Settings",
        "profile-label-name": "Full Name",
        "profile-label-age": "Age",
        "profile-save-btn": "Save Profile",
        "profile-pic-help-text": "Click avatar to change photo",
        "modal-title-notifications": "Notification Center",
        "notify-lbl-push": "Push Notifications",
        "notify-desc-push": "Receive live tracking push messages",
        "notify-lbl-arrival": "Bus Arrival Alerts",
        "notify-desc-arrival": "Alert when bus is 2 minutes away",
        "notify-lbl-traffic": "Traffic Alerts",
        "notify-desc-traffic": "Get updates on delays and roadblocks",
        "notify-lbl-routes": "Route Changes",
        "notify-desc-routes": "Notifications for line alterations",
        "notify-lbl-email": "Email Notifications",
        "notify-desc-email": "Get updates in email inbox",
        "notify-lbl-sound": "Sound",
        "notify-desc-sound": "Enable app audio warning triggers",
        "notify-lbl-vibration": "Vibration",
        "notify-desc-vibration": "Enable haptic triggers",
        "modal-title-settings": "Settings",
        "settings-heading-lang": "Language",
        "settings-heading-appearance": "Appearance",
        "settings-heading-privacy": "Privacy & Account",
        "appearance-light-text": "Light",
        "appearance-dark-text": "Dark",
        "appearance-system-text": "System",
        "privacy-change-pass-btn": "Change Password",
        "privacy-delete-acc-btn": "Delete Account",
        "privacy-logout-btn": "Logout",
        "modal-title-feedback": "Send Feedback",
        "feedback-label-category": "Category",
        "feedback-label-message": "Message",
        "feedback-send-btn": "Send Feedback",
        "feedback-opt-general": "General Feedback",
        "feedback-opt-bug": "Report a Bug",
        "feedback-opt-suggest": "Feature Suggestion",
        "feedback-opt-route": "Incorrect Route / Stops",
        "feedback-opt-other": "Other",
        "modal-title-about": "About App",
        "about-lbl-developed": "Developed by",
        "about-app-desc": "Track public transportation in real time. Access bus positions, schedules, estimates, and route structures across Ouarzazate and Morocco cities.",
        "modal-title-contact": "Contact Us",
        "contact-intro-text": "For questions, support, or developer outreach, contact Bilal Talout:",
        "modal-title-favorites": "Starred Routes",
        "modal-title-history": "Recent Search History",
        "modal-title-bus-list": "All Bus Lines",
        "bus-star-btn-text": "Favorite",
        "bus-stat-eta-label": "ETA",
        "bus-stat-speed-label": "Speed",
        "bus-stat-dist-label": "Distance"
    },
    ar: {
        "sidebar-app-title": "تتبع حافلات المغرب",
        "routes-sidebar-title": "مسارات الحافلات",
        "splash-title-text": "موقع تتبع الحافلات بالمغرب",
        "splash-subtitle-text": "تتبع حافلتك في الوقت الفعلي في جميع أنحاء المغرب.",
        "splash-btn-text": "البدء",
        "onboarding-title": "تسجيل المستخدم",
        "onboarding-subtitle": "يرجى إدخال تفاصيل ملفك الشخصي للمتابعة",
        "onboarding-lbl-name": "الاسم الكامل",
        "onboarding-lbl-age": "العمر",
        "onboarding-save-btn": "البدء",
        "sidebar-profile-role": "مطور برامج",
        "sidebar-status-text": "متصل",
        "menu-text-home": "الرئيسية",
        "menu-text-map": "الخريطة",
        "menu-text-bus": "قائمة الحافلات",
        "menu-text-fav": "المفضلة",
        "menu-text-history": "السجل",
        "menu-text-feedback": "الآراء والتعليقات",
        "menu-text-notify": "الإشعارات",
        "menu-text-settings": "الإعدادات",
        "menu-text-dark": "الوضع الداكن",
        "menu-text-profile": "الملف الشخصي",
        "menu-text-about": "حول التطبيق",
        "menu-text-contact": "اتصل بنا",
        "menu-text-logout": "تسجيل الخروج",
        "modal-title-profile": "إعدادات الملف الشخصي",
        "profile-label-name": "الاسم الكامل",
        "profile-label-age": "العمر",
        "profile-save-btn": "حفظ الملف الشخصي",
        "profile-pic-help-text": "انقر فوق الصورة لتغييرها",
        "modal-title-notifications": "مركز الإشعارات",
        "notify-lbl-push": "إشعارات الهاتف",
        "notify-desc-push": "تلقي رسائل دفع مباشرة للتتبع",
        "notify-lbl-arrival": "تنبيهات وصول الحافلات",
        "notify-desc-arrival": "تنبيه عندما تكون الحافلة على بعد دقيقتين",
        "notify-lbl-traffic": "تنبيهات حركة المرور",
        "notify-desc-traffic": "الحصول على تحديثات حول التأخيرات وحواجز الطرق",
        "notify-lbl-routes": "تغييرات في المسارات",
        "notify-desc-routes": "إشعارات لتعديل الخطوط والمسارات",
        "notify-lbl-email": "إشعارات البريد الإلكتروني",
        "notify-desc-email": "تلقي التحديثات في صندوق بريدك الإلكتروني",
        "notify-lbl-sound": "الصوت",
        "notify-desc-sound": "تمكين التنبيهات الصوتية في التطبيق",
        "notify-lbl-vibration": "الاهتزاز",
        "notify-desc-vibration": "تمكين الاهتزاز عند التنبيه",
        "modal-title-settings": "الإعدادات",
        "settings-heading-lang": "اللغة",
        "settings-heading-appearance": "المظهر",
        "settings-heading-privacy": "الخصوصية والحساب",
        "appearance-light-text": "فاتح",
        "appearance-dark-text": "داكن",
        "appearance-system-text": "النظام",
        "privacy-change-pass-btn": "تغيير كلمة المرور",
        "privacy-delete-acc-btn": "حذف الحساب",
        "privacy-logout-btn": "تسجيل الخروج",
        "modal-title-feedback": "إرسال الآراء والتعليقات",
        "feedback-label-category": "الفئة",
        "feedback-label-message": "الرسالة",
        "feedback-send-btn": "إرسال التعليق",
        "feedback-opt-general": "تعليقات عامة",
        "feedback-opt-bug": "الإبلاغ عن خلل",
        "feedback-opt-suggest": "اقتراح ميزة جديدة",
        "feedback-opt-route": "خطأ في المسار أو المواقف",
        "feedback-opt-other": "أخرى",
        "modal-title-about": "حول التطبيق",
        "about-lbl-developed": "تم التطوير بواسطة",
        "about-app-desc": "تتبع وسائل النقل العام في الوقت الفعلي. يمكنك الوصول إلى مواقع الحافلات والجداول الزمنية والتقديرات والمسارات في ورزازات ومدن المغرب.",
        "modal-title-contact": "اتصل بنا",
        "contact-intro-text": "للأسئلة أو الدعم أو التواصل مع المطور، اتصل ببلال تالوت:",
        "modal-title-favorites": "المسارات المفضلة",
        "modal-title-history": "سجل البحث الأخير",
        "modal-title-bus-list": "جميع خطوط الحافلات",
        "bus-star-btn-text": "المفضلة",
        "bus-stat-eta-label": "الوصول",
        "bus-stat-speed-label": "السرعة",
        "bus-stat-dist-label": "المسافة"
    },
    fr: {
        "sidebar-app-title": "Bus Tracker au Maroc",
        "routes-sidebar-title": "Itinéraires de Bus",
        "splash-title-text": "BUS TRACKER AU MAROC",
        "splash-subtitle-text": "Suivez votre bus en temps réel à travers le Maroc.",
        "splash-btn-text": "Commencer",
        "onboarding-title": "Inscription",
        "onboarding-subtitle": "Entrez vos coordonnées pour continuer",
        "onboarding-lbl-name": "Nom complet",
        "onboarding-lbl-age": "Âge",
        "onboarding-save-btn": "Commencer",
        "sidebar-profile-role": "Développeur",
        "sidebar-status-text": "En ligne",
        "menu-text-home": "Accueil",
        "menu-text-map": "Carte",
        "menu-text-bus": "Liste des Bus",
        "menu-text-fav": "Favoris",
        "menu-text-history": "Historique",
        "menu-text-feedback": "Commentaires",
        "menu-text-notify": "Notifications",
        "menu-text-settings": "Paramètres",
        "menu-text-dark": "Mode Sombre",
        "menu-text-profile": "Profil",
        "menu-text-about": "À Propos",
        "menu-text-contact": "Contact",
        "menu-text-logout": "Déconnexion",
        "modal-title-profile": "Paramètres du Profil",
        "profile-label-name": "Nom complet",
        "profile-label-age": "Âge",
        "profile-save-btn": "Enregistrer",
        "profile-pic-help-text": "Cliquez pour changer de photo",
        "modal-title-notifications": "Centre de Notifications",
        "notify-lbl-push": "Notifications Push",
        "notify-desc-push": "Recevoir des notifications de suivi en direct",
        "notify-lbl-arrival": "Alertes d'Arrivée",
        "notify-desc-arrival": "Alerte quand le bus est à 2 minutes",
        "notify-lbl-traffic": "Alertes Trafic",
        "notify-desc-traffic": "Recevoir des alertes de retards et barrages",
        "notify-lbl-routes": "Modifications de Route",
        "notify-desc-routes": "Alertes pour les altérations de ligne",
        "notify-lbl-email": "Notifications E-mail",
        "notify-desc-email": "Recevoir des mises à jour par e-mail",
        "notify-lbl-sound": "Son",
        "notify-desc-sound": "Activer les alertes sonores de l'application",
        "notify-lbl-vibration": "Vibration",
        "notify-desc-vibration": "Activer le retour haptique",
        "modal-title-settings": "Paramètres",
        "settings-heading-lang": "Langue",
        "settings-heading-appearance": "Apparence",
        "settings-heading-privacy": "Confidentialité & Compte",
        "appearance-light-text": "Clair",
        "appearance-dark-text": "Sombre",
        "appearance-system-text": "Système",
        "privacy-change-pass-btn": "Changer le mot de passe",
        "privacy-delete-acc-btn": "Supprimer le compte",
        "privacy-logout-btn": "Déconnexion",
        "modal-title-feedback": "Envoyer des Commentaires",
        "feedback-label-category": "Catégorie",
        "feedback-label-message": "Message",
        "feedback-send-btn": "Envoyer",
        "feedback-opt-general": "Commentaire Général",
        "feedback-opt-bug": "Signaler un Bug",
        "feedback-opt-suggest": "Suggestion de Fonctionnalité",
        "feedback-opt-route": "Itinéraire / Arrêt Incorrect",
        "feedback-opt-other": "Autre",
        "modal-title-about": "À Propos",
        "about-lbl-developed": "Développé par",
        "about-app-desc": "Suivez les transports publics en temps réel. Accédez aux positions des bus, aux horaires, aux estimations et aux structures d'itinéraires.",
        "modal-title-contact": "Contactez-nous",
        "contact-intro-text": "Pour des questions ou support, contactez Bilal Talout:",
        "modal-title-favorites": "Itinéraires Favoris",
        "modal-title-history": "Historique de Recherche",
        "modal-title-bus-list": "Toutes les Lignes",
        "bus-star-btn-text": "Favoris",
        "bus-stat-eta-label": "Arrivée",
        "bus-stat-speed-label": "Vitesse",
        "bus-stat-dist-label": "Distance"
    },
    es: {
        "sidebar-app-title": "Bus Tracker en Marruecos",
        "routes-sidebar-title": "Rutas de Autobús",
        "splash-title-text": "BUS TRACKER EN MARRUECOS",
        "splash-subtitle-text": "Siga su autobús en tiempo real por todo Marruecos.",
        "splash-btn-text": "Comenzar",
        "onboarding-title": "Registro",
        "onboarding-subtitle": "Ingrese sus datos para continuar",
        "onboarding-lbl-name": "Nombre completo",
        "onboarding-lbl-age": "Edad",
        "onboarding-save-btn": "Comenzar",
        "sidebar-profile-role": "Desarrollador",
        "sidebar-status-text": "En línea",
        "menu-text-home": "Inicio",
        "menu-text-map": "Mapa",
        "menu-text-bus": "Lista de Autobuses",
        "menu-text-fav": "Favoritos",
        "menu-text-history": "Historial",
        "menu-text-feedback": "Comentarios",
        "menu-text-notify": "Notificaciones",
        "menu-text-settings": "Ajustes",
        "menu-text-dark": "Modo Oscuro",
        "menu-text-profile": "Perfil",
        "menu-text-about": "Acerca de",
        "menu-text-contact": "Contacto",
        "menu-text-logout": "Cerrar Sesión",
        "modal-title-profile": "Ajustes del Perfil",
        "profile-label-name": "Nombre completo",
        "profile-label-age": "Edad",
        "profile-save-btn": "Guardar Perfil",
        "profile-pic-help-text": "Haga clic para cambiar foto",
        "modal-title-notifications": "Centro de Notificaciones",
        "notify-lbl-push": "Notificaciones Push",
        "notify-desc-push": "Recibir notificaciones de seguimiento en vivo",
        "notify-lbl-arrival": "Alertas de Llegada",
        "notify-desc-arrival": "Alertar cuando el autobús esté a 2 minutos",
        "notify-lbl-traffic": "Alertas de Tráfico",
        "notify-desc-traffic": "Recibir alertas sobre retrasos y desvíos",
        "notify-lbl-routes": "Cambios de Ruta",
        "notify-desc-routes": "Alertas para alteraciones de líneas",
        "notify-lbl-email": "Notificaciones de Correo",
        "notify-desc-email": "Reciba actualizaciones en su correo electrónico",
        "notify-lbl-sound": "Sonido",
        "notify-desc-sound": "Activar alertas de sonido de la aplicación",
        "notify-lbl-vibration": "Vibración",
        "notify-desc-vibration": "Activar vibración haptica",
        "modal-title-settings": "Ajustes",
        "settings-heading-lang": "Idioma",
        "settings-heading-appearance": "Apariencia",
        "settings-heading-privacy": "Privacidad y Cuenta",
        "appearance-light-text": "Claro",
        "appearance-dark-text": "Oscuro",
        "appearance-system-text": "Sistema",
        "privacy-change-pass-btn": "Cambiar Contraseña",
        "privacy-delete-acc-btn": "Eliminar Cuenta",
        "privacy-logout-btn": "Cerrar Sesión",
        "modal-title-feedback": "Enviar Comentarios",
        "feedback-label-category": "Categoría",
        "feedback-label-message": "Mensaje",
        "feedback-send-btn": "Enviar",
        "feedback-opt-general": "Comentario General",
        "feedback-opt-bug": "Reportar un Error",
        "feedback-opt-suggest": "Sugerencia de Función",
        "feedback-opt-route": "Ruta / Parada Incorrecta",
        "feedback-opt-other": "Otro",
        "modal-title-about": "Acerca de",
        "about-lbl-developed": "Desarrollado por",
        "about-app-desc": "Siga el transporte público en tiempo real. Acceda a posiciones de autobuses, horarios, estimaciones y estructuras de rutas.",
        "modal-title-contact": "Contacto",
        "contact-intro-text": "Para soporte o preguntas, contacte a Bilal Talout:",
        "modal-title-favorites": "Rutas Starred",
        "modal-title-history": "Historial de Búsquedas",
        "modal-title-bus-list": "Todas las Líneas",
        "bus-star-btn-text": "Favorito",
        "bus-stat-eta-label": "Llegada",
        "bus-stat-speed-label": "Velocidad",
        "bus-stat-dist-label": "Distancia"
    }
};

function setLanguage(lang) {
    localStorage.setItem('app_lang', lang);

    // Select correct language card in settings
    document.querySelectorAll('[data-lang]').forEach(card => {
        if (card.dataset.lang === lang) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    });

    const dict = translations[lang] || translations.en;

    // Update elements
    for (const [id, val] of Object.entries(dict)) {
        const el = document.getElementById(id);
        if (el) {
            if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
                // If label is managed separately
            } else {
                el.textContent = val;
            }
        }
    }

    // Set page layout direction
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }

    // Update placeholder in search
    const searchInp = document.getElementById('bus-search-input');
    if (searchInp) {
        if (lang === 'ar') {
            searchInp.placeholder = 'ابحث عن طريق الحي، المنطقة، أو رقم الحافلة...';
        } else if (lang === 'fr') {
            searchInp.placeholder = 'Rechercher par quartier, zone ou numéro...';
        } else if (lang === 'es') {
            searchInp.placeholder = 'Buscar por barrio, zona o número...';
        } else {
            searchInp.placeholder = 'Search by Neighborhood, Area, Bus Number...';
        }
    }
}

// -------------------- MAIN APP LOGIC INITIALIZATION --------------------
function initAppLogic() {
    // 1. Sidebar open/close
    const sidebar = document.getElementById('sidebar-menu-panel');
    const overlay = document.getElementById('sidebar-overlay-bg');
    const toggleBtn = document.getElementById('sidebar-toggle-btn');

    if (toggleBtn && sidebar && overlay) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.add('open');
            overlay.classList.add('visible');
        });

        overlay.addEventListener('click', () => {
            sidebar.classList.remove('open');
            overlay.classList.remove('visible');
        });
    }

    // 1b. Routes Sidebar Drawer open/close
    const routesSidebar = document.getElementById('routes-sidebar');
    const routesOverlay = document.getElementById('routes-overlay-bg');
    const routesToggleBtn = document.getElementById('routes-toggle-btn');
    const routesCloseBtn = document.getElementById('routes-sidebar-close-btn');

    if (routesToggleBtn && routesSidebar && routesOverlay) {
        routesToggleBtn.addEventListener('click', () => {
            routesSidebar.classList.add('open');
            routesOverlay.classList.add('visible');
        });

        const closeRoutesSidebar = () => {
            routesSidebar.classList.remove('open');
            routesOverlay.classList.remove('visible');
        };

        routesOverlay.addEventListener('click', closeRoutesSidebar);
        if (routesCloseBtn) {
            routesCloseBtn.addEventListener('click', closeRoutesSidebar);
        }
    }

    // 1c. Attach click listener for routes sidebar items
    document.querySelectorAll('.routes-item').forEach(button => {
        button.addEventListener('click', () => {
            const busId = button.dataset.bus;
            selectBus(busId);
            // Hide the drawer on mobile when clicking a route item
            if (routesSidebar) routesSidebar.classList.remove('open');
            if (routesOverlay) routesOverlay.classList.remove('visible');
        });
    });

    // 2. Profile picture picker
    const triggers = ['profile-avatar-trigger', 'profile-edit-avatar-trigger'];
    const uploaders = ['profile-pic-uploader', 'profile-edit-pic-uploader'];

    triggers.forEach((triggerId, index) => {
        const trigger = document.getElementById(triggerId);
        const uploader = document.getElementById(uploaders[index]);
        if (trigger && uploader) {
            trigger.addEventListener('click', () => uploader.click());

            uploader.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function (evt) {
                        const base64Img = evt.target.result;
                        // Save in profile
                        const profileStr = localStorage.getItem('local_user_profile');
                        let profile = profileStr ? JSON.parse(profileStr) : {};
                        profile.avatar = base64Img;
                        localStorage.setItem('local_user_profile', JSON.stringify(profile));

                        // Load profile changes
                        loadLocalProfile();
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    });

    // 3. Search and dropdown functionality
    const searchInp = document.getElementById('bus-search-input');
    const clearBtn = document.getElementById('search-clear-btn');
    const resultsBox = document.getElementById('search-results');

    if (searchInp && resultsBox && clearBtn) {
        searchInp.addEventListener('input', () => {
            const query = searchInp.value.trim().toLowerCase();

            if (!query) {
                resultsBox.style.display = 'none';
                clearBtn.classList.add('hidden');
                return;
            }

            clearBtn.classList.remove('hidden');

            // Search bus lines
            const matches = [];
            for (const [id, bus] of Object.entries(busRoutes)) {
                const isMatch = bus.name.toLowerCase().includes(query) ||
                    bus.number.includes(query) ||
                    bus.keywords.some(k => k.includes(query)) ||
                    bus.stops.some(s => s.name.toLowerCase().includes(query));
                if (isMatch) {
                    matches.push({ id, ...bus });
                }
            }

            // Render matching dropdown items
            if (matches.length > 0) {
                resultsBox.innerHTML = matches.map(match => `
                    <div class="search-result-item" data-bus-id="${match.id}">
                        <div class="list-card-details">
                            <span class="search-result-title">🚌 Line ${match.number} - ${match.name}</span>
                            <span class="search-result-subtitle">${match.destination}</span>
                        </div>
                        <span style="font-size: 0.8rem; background: var(--accent-color); color: white; padding: 2px 6px; border-radius: 4px;">Select</span>
                    </div>
                `).join('');
                resultsBox.style.display = 'block';

                // Results click hook
                document.querySelectorAll('.search-result-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const busId = item.dataset.busId;
                        selectBus(busId);
                    });
                });
            } else {
                resultsBox.innerHTML = `<div style="padding: 1rem; text-align: center; color: var(--text-secondary);">No lines found</div>`;
                resultsBox.style.display = 'block';
            }
        });

        clearBtn.addEventListener('click', () => {
            searchInp.value = '';
            resultsBox.style.display = 'none';
            clearBtn.classList.add('hidden');
        });
    }

    // Helper selection
    function selectBus(busId) {
        const bus = busRoutes[busId];
        if (!bus) return;

        // Highlight active item in routes sidebar
        document.querySelectorAll('.routes-item').forEach(btn => {
            if (btn.dataset.bus === busId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Hide search results
        if (resultsBox) resultsBox.style.display = 'none';
        if (searchInp) searchInp.value = bus.name;

        // Add search history
        addToHistory(busId);

        // Zoom & display route
        showBusRoute(busId);

        // Open Bus Info Card
        const detailCard = document.getElementById('bus-detail-card');
        const searchContainer = document.getElementById('search-container');

        if (detailCard) {
            document.getElementById('bus-card-num').textContent = `Line ${bus.number}`;
            document.getElementById('bus-card-name').textContent = bus.name;
            document.getElementById('bus-card-dest-val').textContent = `Destination: ${bus.destination}`;

            // Set speed, distance, eta values
            document.getElementById('bus-stat-eta').textContent = bus.eta || "10 min";
            document.getElementById('bus-stat-speed').textContent = bus.speed || "35 km/h";
            document.getElementById('bus-stat-dist').textContent = bus.distance || "2.5 km";

            // Set live coords text
            document.getElementById('bus-live-coords').textContent = `${bus.route[0][0].toFixed(4)}, ${bus.route[0][1].toFixed(4)}`;

            // Stars check
            checkStarredRouteState(busId);

            detailCard.classList.add('show');
            if (searchContainer) searchContainer.classList.add('shift-up');
        }
    }

    // Detailed Card Close
    const closeBusBtn = document.getElementById('close-bus-card-btn');
    if (closeBusBtn) {
        closeBusBtn.addEventListener('click', () => {
            const detailCard = document.getElementById('bus-detail-card');
            const searchContainer = document.getElementById('search-container');
            if (detailCard) detailCard.classList.remove('show');
            if (searchContainer) searchContainer.classList.remove('shift-up');

            // Restore all route lines on the map
            for (const [id, line] of Object.entries(allRouteLines)) {
                line.setStyle({ opacity: 0.6, weight: 5 });
                if (!map.hasLayer(line)) line.addTo(map);
            }

            // Remove active highlighting from all routes in the sidebar
            document.querySelectorAll('.routes-item').forEach(btn => btn.classList.remove('active'));

            // Clear map routes detail
            if (currentBusMarker) map.removeLayer(currentBusMarker);
            if (animationInterval) clearInterval(animationInterval);
            currentLayers.forEach(layer => map.removeLayer(layer));
            currentLayers = [];
            currentRoute = null;

            // Zoom back to show all routes
            const group = new L.featureGroup(Object.values(allRouteLines));
            if (group.getBounds().isValid()) {
                map.fitBounds(group.getBounds(), { padding: [50, 50] });
            }
        });
    }

    // Starring routes
    const starBtn = document.getElementById('star-bus-route-btn');
    if (starBtn) {
        starBtn.addEventListener('click', () => {
            const activeBusName = document.getElementById('bus-card-name').textContent;
            // Find busId by name match
            const busId = Object.keys(busRoutes).find(key => busRoutes[key].name === activeBusName);
            if (busId) {
                toggleStarredRoute(busId);
            }
        });
    }

    function checkStarredRouteState(busId) {
        const starBtn = document.getElementById('star-bus-route-btn');
        if (!starBtn) return;
        const favsStr = localStorage.getItem('local_favorites') || '[]';
        const favs = JSON.parse(favsStr);
        const icon = starBtn.querySelector('i');

        if (favs.includes(busId)) {
            starBtn.classList.add('star-active');
            if (icon) {
                icon.className = 'fas fa-star';
            }
        } else {
            starBtn.classList.remove('star-active');
            if (icon) {
                icon.className = 'far fa-star';
            }
        }
    }

    function toggleStarredRoute(busId) {
        const favsStr = localStorage.getItem('local_favorites') || '[]';
        let favs = JSON.parse(favsStr);

        if (favs.includes(busId)) {
            favs = favs.filter(id => id !== busId);
        } else {
            favs.push(busId);
        }

        localStorage.setItem('local_favorites', JSON.stringify(favs));
        checkStarredRouteState(busId);

        // Refresh favorite modals if open
        renderFavoritesList();
    }

    function addToHistory(busId) {
        const histStr = localStorage.getItem('local_history') || '[]';
        let hist = JSON.parse(histStr);

        // Avoid duplicate items
        hist = hist.filter(id => id !== busId);
        hist.unshift(busId);

        // Cap history to 5 items
        if (hist.length > 5) hist.pop();

        localStorage.setItem('local_history', JSON.stringify(hist));
        renderHistoryList();
    }

    // 4. Modal Triggers & Openers
    const modalButtons = [
        { btnId: 'menu-profile-btn', modalId: 'profile-modal', onOpen: fillProfileForm },
        { btnId: 'menu-notify-btn', modalId: 'notifications-modal', onOpen: loadNotificationSettings },
        { btnId: 'menu-settings-btn', modalId: 'settings-modal', onOpen: loadSettingsModal },
        { btnId: 'menu-feedback-btn', modalId: 'feedback-modal', onOpen: resetFeedbackForm },
        { btnId: 'menu-about-btn', modalId: 'about-modal' },
        { btnId: 'menu-contact-btn', modalId: 'contact-modal' },
        { btnId: 'menu-fav-btn', modalId: 'favorites-modal', onOpen: renderFavoritesList },
        { btnId: 'menu-history-btn', modalId: 'history-modal', onOpen: renderHistoryList },
        { btnId: 'menu-bus-btn', modalId: 'bus-list-modal', onOpen: renderBusListModal }
    ];

    modalButtons.forEach(config => {
        const btn = document.getElementById(config.btnId);
        if (btn) {
            btn.addEventListener('click', () => {
                // Close sidebar first
                if (sidebar) sidebar.classList.remove('open');
                if (overlay) overlay.classList.remove('visible');

                openModal(config.modalId);
                if (config.onOpen) config.onOpen();
            });
        }
    });

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
        }
    }

    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
        }
    }

    // Close Modals events
    document.querySelectorAll('.close-modal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            closeModal(btn.dataset.modal);
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('app-modal')) {
            e.target.classList.remove('show');
        }
    });

    // 5. Profile Form Submit
    const profileForm = document.getElementById('profile-edit-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('profile-input-name').value;
            const age = document.getElementById('profile-input-age').value;

            const profileStr = localStorage.getItem('local_user_profile');
            let profile = profileStr ? JSON.parse(profileStr) : {};
            profile.name = name;
            profile.age = age;

            localStorage.setItem('local_user_profile', JSON.stringify(profile));

            // Reload
            loadLocalProfile();
            closeModal('profile-modal');
        });
    }

    function fillProfileForm() {
        const profileStr = localStorage.getItem('local_user_profile');
        if (profileStr) {
            const profile = JSON.parse(profileStr);
            document.getElementById('profile-input-name').value = profile.name || '';
            document.getElementById('profile-input-age').value = profile.age || '';
        }
    }

    // 6. Notification Settings Switches
    const notificationSwitches = [
        'notify-toggle-push', 'notify-toggle-arrival', 'notify-toggle-traffic',
        'notify-toggle-routes', 'notify-toggle-email', 'notify-toggle-sound',
        'notify-toggle-vibration'
    ];

    notificationSwitches.forEach(switchId => {
        const el = document.getElementById(switchId);
        if (el) {
            el.addEventListener('change', () => {
                const settings = {};
                notificationSwitches.forEach(id => {
                    const chk = document.getElementById(id);
                    if (chk) settings[id] = chk.checked;
                });
                localStorage.setItem('local_notifications', JSON.stringify(settings));
            });
        }
    });

    function loadNotificationSettings() {
        const settingsStr = localStorage.getItem('local_notifications');
        if (settingsStr) {
            const settings = JSON.parse(settingsStr);
            for (const [id, checked] of Object.entries(settings)) {
                const chk = document.getElementById(id);
                if (chk) chk.checked = checked;
            }
        }
    }

    // 7. Settings Modal bindings (Language + Theme)
    function loadSettingsModal() {
        // Highlight active lang
        const curLang = localStorage.getItem('app_lang') || 'en';
        setLanguage(curLang);

        // Highlight active theme
        const curTheme = localStorage.getItem('app_theme') || 'light';
        applyTheme(curTheme);
    }

    document.querySelectorAll('[data-lang]').forEach(card => {
        card.addEventListener('click', () => {
            setLanguage(card.dataset.lang);
        });
    });

    document.querySelectorAll('[data-theme-val]').forEach(card => {
        card.addEventListener('click', () => {
            applyTheme(card.dataset.themeVal);
        });
    });

    // Dark Mode Toggle directly in menu list
    const darkBtn = document.getElementById('menu-dark-btn');
    if (darkBtn) {
        darkBtn.addEventListener('click', () => {
            if (sidebar) sidebar.classList.remove('open');
            if (overlay) overlay.classList.remove('visible');

            const curTheme = localStorage.getItem('app_theme') || 'light';
            const nextTheme = curTheme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    }

    // 8. Feedback Form Stars & Submits
    let selectedRating = 0;
    const ratingStars = document.querySelectorAll('.rating-star');
    ratingStars.forEach(star => {
        star.addEventListener('click', () => {
            selectedRating = parseInt(star.dataset.rating);
            updateStarsUI(selectedRating);
        });
        star.addEventListener('mouseover', () => {
            updateStarsUI(parseInt(star.dataset.rating));
        });
        star.addEventListener('mouseout', () => {
            updateStarsUI(selectedRating);
        });
    });

    function updateStarsUI(rating) {
        ratingStars.forEach(star => {
            const rateVal = parseInt(star.dataset.rating);
            if (rateVal <= rating) {
                star.classList.add('selected');
            } else {
                star.classList.remove('selected');
            }
        });
    }

    const feedbackForm = document.getElementById('feedback-submit-form');
    const successBox = document.getElementById('feedback-success-checkmark-box');
    if (feedbackForm && successBox) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Run success animation
            feedbackForm.style.display = 'none';
            successBox.style.display = 'block';

            setTimeout(() => {
                closeModal('feedback-modal');
                // Reset form
                resetFeedbackForm();
            }, 2500);
        });
    }

    function resetFeedbackForm() {
        if (feedbackForm) feedbackForm.style.display = 'block';
        if (successBox) successBox.style.display = 'none';
        selectedRating = 0;
        updateStarsUI(0);
        const feedbackMsg = document.getElementById('feedback-message');
        if (feedbackMsg) feedbackMsg.value = '';
    }

    // 9. Stars, History and Lists render
    function renderFavoritesList() {
        const favsStr = localStorage.getItem('local_favorites') || '[]';
        const favs = JSON.parse(favsStr);
        const container = document.getElementById('favorites-list-container');

        if (!container) return;

        if (favs.length === 0) {
            container.innerHTML = `<div style="text-align: center; padding: 1.5rem; color: var(--text-secondary);">No starred lines yet.</div>`;
            return;
        }

        container.innerHTML = favs.map(busId => {
            const bus = busRoutes[busId];
            if (!bus) return '';
            return `
                <div class="list-ui-card" data-bus-link="${busId}">
                    <div class="list-card-details">
                        <span class="list-card-title">Line ${bus.number} - ${bus.name}</span>
                        <span class="list-card-subtitle">Destination: ${bus.destination}</span>
                    </div>
                    <div class="list-card-actions">
                        <button class="bus-action-btn star-active" style="border: none; padding: 8px;"><i class="fas fa-star" style="color: #f1c40f;"></i></button>
                    </div>
                </div>
            `;
        }).join('');

        // Bind clicks to locate
        container.querySelectorAll('.list-ui-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Ignore click if clicking the star button directly
                if (e.target.closest('button')) {
                    const busId = card.dataset.busLink;
                    toggleStarredRoute(busId);
                    return;
                }
                const busId = card.dataset.busLink;
                closeModal('favorites-modal');
                selectBus(busId);
            });
        });
    }

    function renderHistoryList() {
        const histStr = localStorage.getItem('local_history') || '[]';
        const hist = JSON.parse(histStr);
        const container = document.getElementById('history-list-container');

        if (!container) return;

        if (hist.length === 0) {
            container.innerHTML = `<div style="text-align: center; padding: 1.5rem; color: var(--text-secondary);">No search history.</div>`;
            return;
        }

        container.innerHTML = hist.map(busId => {
            const bus = busRoutes[busId];
            if (!bus) return '';
            return `
                <div class="list-ui-card" data-bus-link="${busId}">
                    <div class="list-card-details">
                        <span class="list-card-title">Line ${bus.number} - ${bus.name}</span>
                        <span class="list-card-subtitle">${bus.destination}</span>
                    </div>
                    <div class="list-card-actions">
                        <i class="fas fa-history" style="color: var(--text-secondary);"></i>
                    </div>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.list-ui-card').forEach(card => {
            card.addEventListener('click', () => {
                const busId = card.dataset.busLink;
                closeModal('history-modal');
                selectBus(busId);
            });
        });
    }

    function renderBusListModal() {
        const container = document.getElementById('bus-list-container');
        if (!container) return;

        container.innerHTML = Object.entries(busRoutes).map(([id, bus]) => `
            <div class="list-ui-card" data-bus-link="${id}">
                <div class="list-card-details">
                    <span class="list-card-title">Line ${bus.number} - ${bus.name}</span>
                    <span class="list-card-subtitle">${bus.destination}</span>
                </div>
                <div class="list-card-actions">
                    <span style="font-size: 0.8rem; background: var(--accent-color); color: white; padding: 4px 10px; border-radius: 8px;">Map</span>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.list-ui-card').forEach(card => {
            card.addEventListener('click', () => {
                const busId = card.dataset.busLink;
                closeModal('bus-list-modal');
                selectBus(busId);
            });
        });
    }

    // 10. Logout handler
    const logoutBtn = document.getElementById('menu-logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('local_user_profile');
            // Refresh
            window.location.reload();
        });
    }

    // 11. Privacy Account actions
    const privacyPass = document.getElementById('privacy-change-pass-btn');
    const privacyDel = document.getElementById('privacy-delete-acc-btn');
    const privacyLogout = document.getElementById('privacy-logout-btn');

    if (privacyPass) {
        privacyPass.addEventListener('click', () => {
            alert('Change Password feature is managed locally for demo. Profile is secure.');
        });
    }

    if (privacyDel) {
        privacyDel.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete your profile? This action will remove all local data.')) {
                localStorage.removeItem('local_user_profile');
                localStorage.removeItem('local_favorites');
                localStorage.removeItem('local_history');
                localStorage.removeItem('local_notifications');
                window.location.reload();
            }
        });
    }

    if (privacyLogout) {
        privacyLogout.addEventListener('click', () => {
            localStorage.removeItem('local_user_profile');
            window.location.reload();
        });
    }

    // 12. Menu home / map triggers
    const menuHome = document.getElementById('menu-home-btn');
    const menuMap = document.getElementById('menu-map-btn');

    if (menuHome) {
        menuHome.addEventListener('click', () => {
            if (sidebar) sidebar.classList.remove('open');
            if (overlay) overlay.classList.remove('visible');
            if (map) map.setView([30.9250, -6.9130], 14);
        });
    }

    if (menuMap) {
        menuMap.addEventListener('click', () => {
            if (sidebar) sidebar.classList.remove('open');
            if (overlay) overlay.classList.remove('visible');
        });
    }

    // Trigger initial settings
    const savedLang = localStorage.getItem('app_lang') || 'en';
    setLanguage(savedLang);
    const savedTheme = localStorage.getItem('app_theme') || 'light';
    applyTheme(savedTheme);
}

// Initialize app and landing sequence
document.addEventListener('DOMContentLoaded', () => {
    renderApp();

    // Check if user is already onboarding
    const profileStr = localStorage.getItem('local_user_profile');
    if (profileStr) {
        loadLocalProfile();
    }

    // Setup splash screen and clicks
    handleLandingSequence();

    // Setup theme & language initially
    const savedLang = localStorage.getItem('app_lang') || 'en';
    setLanguage(savedLang);
    const savedTheme = localStorage.getItem('app_theme') || 'light';
    applyTheme(savedTheme);
});

