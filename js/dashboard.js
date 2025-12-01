// Toggle sidebar for mobile
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
}

// Show different sections
function showSection(section, event) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    if (event) {
        event.target.closest('.nav-item').classList.add('active');
    }
    
    // Hide all sections
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = '';
    
    // Show selected section
    const sections = {
        courses: createCoursesSection(),
        resources: createResourcesSection(),
        messages: createMessagesSection(),
        completed: createCompletedSection(),
        certificates: createCertificatesSection(),
        profile: createProfileSection(),
        notifications: createNotificationsSection(),
        marketplace: createMarketplaceSection(),
        funding: createFundingSection(),
        events: createEventsSection(),
        teacher: createTeacherSection(),
        artists: createArtistsSection(),
        supported: createSupportedSection(),
        auction: createAuctionSection(),
        cart: createCartSection(),
        tour: createTourSection()
    };
    
    mainContent.innerHTML = sections[section] || '<h1>Section not found</h1>';
}

function createCoursesSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-book"></i> My Courses</h1>
                <p>Explore and continue your learning journey</p>
            </div>
        </header>
        <div class="courses-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400') center/cover;"></div>
                    <div class="course-content">
                        <h4>Visual Arts</h4>
                        <p>Learn the fundamentals of visual arts and design</p>
                        <div class="course-meta">
                            <span><i class="fas fa-clock"></i> 12 hours</span>
                            <span><i class="fas fa-star"></i> 4.8</span>
                        </div>
                        <button class="course-btn">VIEW COURSE</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400') center/cover;"></div>
                    <div class="course-content">
                        <h4>Design & Branding</h4>
                        <p>Master branding and design principles</p>
                        <div class="course-meta">
                            <span><i class="fas fa-clock"></i> 8 hours</span>
                            <span><i class="fas fa-star"></i> 4.9</span>
                        </div>
                        <button class="course-btn">VIEW COURSE</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400') center/cover;"></div>
                    <div class="course-content">
                        <h4>Digital Marketing</h4>
                        <p>Learn modern marketing strategies</p>
                        <div class="course-meta">
                            <span><i class="fas fa-clock"></i> 10 hours</span>
                            <span><i class="fas fa-star"></i> 4.7</span>
                        </div>
                        <button class="course-btn">VIEW COURSE</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400') center/cover;"></div>
                    <div class="course-content">
                        <h4>Photography Basics</h4>
                        <p>Master the art of photography</p>
                        <div class="course-meta">
                            <span><i class="fas fa-clock"></i> 6 hours</span>
                            <span><i class="fas fa-star"></i> 4.6</span>
                        </div>
                        <button class="course-btn">VIEW COURSE</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createResourcesSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-folder-open"></i> Resources</h1>
                <p>Access learning materials, guides, and documentation</p>
            </div>
        </header>
        <div class="documents-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-file-pdf" style="font-size: 3rem; color: white;"></i>
                    </div>
                    <div class="course-content">
                        <h4>Course Materials</h4>
                        <p>PDF guides and study materials</p>
                        <button class="course-btn">DOWNLOAD</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-video" style="font-size: 3rem; color: white;"></i>
                    </div>
                    <div class="course-content">
                        <h4>Video Tutorials</h4>
                        <p>Step-by-step video guides</p>
                        <button class="course-btn">WATCH</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-book-open" style="font-size: 3rem; color: #333;"></i>
                    </div>
                    <div class="course-content">
                        <h4>E-Books</h4>
                        <p>Digital books and references</p>
                        <button class="course-btn">READ</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createMessagesSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-comments"></i> Messages</h1>
                <p>Your conversations and notifications</p>
            </div>
        </header>
        <div class="documents-section">
            <div class="documents-list">
                <div class="document-item">
                    <div class="doc-icon" style="background: #3b82f6;"><i class="fas fa-user"></i></div>
                    <div class="doc-info">
                        <h4>John Instructor</h4>
                        <p>Great work on your recent assignment! Keep it up.</p>
                        <div class="doc-meta">
                            <span><i class="fas fa-clock"></i> 2 hours ago</span>
                        </div>
                    </div>
                </div>
                <div class="document-item">
                    <div class="doc-icon" style="background: #10b981;"><i class="fas fa-user"></i></div>
                    <div class="doc-info">
                        <h4>Support Team</h4>
                        <p>Your certificate is ready for download</p>
                        <div class="doc-meta">
                            <span><i class="fas fa-clock"></i> 1 day ago</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createCompletedSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-check-circle"></i> Completed Courses</h1>
                <p>Courses you've successfully finished</p>
            </div>
        </header>
        <div class="courses-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-check-circle" style="font-size: 3rem; color: white;"></i>
                    </div>
                    <div class="course-content">
                        <h4>Introduction to Design</h4>
                        <p>Completed on Jan 15, 2024</p>
                        <button class="course-btn">VIEW CERTIFICATE</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createCertificatesSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-certificate"></i> Certificates</h1>
                <p>Your earned certificates and achievements</p>
            </div>
        </header>
        <div class="courses-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-award" style="font-size: 3rem; color: white;"></i>
                    </div>
                    <div class="course-content">
                        <h4>Design Fundamentals</h4>
                        <p>Issued: January 2024</p>
                        <button class="course-btn">DOWNLOAD</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createProfileSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-user"></i> Profile</h1>
                <p>Manage your profile information</p>
            </div>
        </header>
        <div class="profile-section">
            <div class="profile-info">
                <div class="profile-avatar" style="background: url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400') center/cover;"></div>
                <div class="profile-details">
                    <h3>MaChrist Amissah</h3>
                    <p>Student | NextGen Learner</p>
                </div>
                <div class="profile-actions">
                    <button class="btn-secondary">Edit Profile</button>
                    <button class="btn-secondary">Settings</button>
                </div>
            </div>
        </div>
    `;
}

function createNotificationsSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-bell"></i> Notifications</h1>
                <p>Stay updated with your activities</p>
            </div>
        </header>
        <div class="documents-section">
            <div class="documents-list">
                <div class="document-item">
                    <div class="doc-icon" style="background: #eab308;"><i class="fas fa-bell"></i></div>
                    <div class="doc-info">
                        <h4>New Course Available</h4>
                        <p>Check out the latest course on Advanced Design</p>
                        <div class="doc-meta">
                            <span><i class="fas fa-clock"></i> 3 hours ago</span>
                        </div>
                    </div>
                </div>
                <div class="document-item">
                    <div class="doc-icon" style="background: #10b981;"><i class="fas fa-check"></i></div>
                    <div class="doc-info">
                        <h4>Assignment Graded</h4>
                        <p>Your assignment has been graded. Score: 95/100</p>
                        <div class="doc-meta">
                            <span><i class="fas fa-clock"></i> 1 day ago</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createMarketplaceSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-shopping-bag"></i> Marketplace</h1>
                <p>Browse and sell your artwork</p>
            </div>
        </header>
        <div class="courses-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400') center/cover;"></div>
                    <div class="course-content">
                        <h4>Digital Art Collection</h4>
                        <p>Explore trending digital artworks</p>
                        <button class="course-btn">BROWSE</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400') center/cover;"></div>
                    <div class="course-content">
                        <h4>Your Listings</h4>
                        <p>Manage your artwork listings</p>
                        <button class="course-btn">VIEW</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createFundingSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-hand-holding-usd"></i> Funding Requests</h1>
                <p>Manage your funding requests</p>
            </div>
        </header>
        <div class="documents-section">
            <div class="documents-list">
                <div class="document-item">
                    <div class="doc-icon" style="background: #3b82f6;"><i class="fas fa-dollar-sign"></i></div>
                    <div class="doc-info">
                        <h4>Seed Funding Request</h4>
                        <p>Status: Under Review | Amount: $50,000</p>
                        <div class="doc-meta">
                            <span><i class="fas fa-calendar"></i> Submitted: Jan 10, 2024</span>
                        </div>
                    </div>
                    <span class="doc-status under-review">Pending</span>
                </div>
            </div>
        </div>
    `;
}

function createEventsSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-calendar-alt"></i> Events</h1>
                <p>Upcoming events and workshops</p>
            </div>
        </header>
        <div class="courses-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-calendar-check" style="font-size: 3rem; color: white;"></i>
                    </div>
                    <div class="course-content">
                        <h4>Art Exhibition 2024</h4>
                        <p>Join us for the annual art showcase</p>
                        <div class="course-meta">
                            <span><i class="fas fa-calendar"></i> Feb 15, 2024</span>
                        </div>
                        <button class="course-btn">REGISTER</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createTeacherSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-chalkboard-teacher"></i> Become a Teacher</h1>
                <p>Apply to become a teacher on our platform</p>
            </div>
        </header>
        <div class="profile-section">
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-graduation-cap" style="font-size: 5rem; color: #3b82f6; margin-bottom: 2rem;"></i>
                <h2>Share Your Knowledge</h2>
                <p style="margin: 1rem 0 2rem;">Join our community of educators and inspire learners worldwide</p>
                <button class="btn-primary" style="padding: 1rem 2rem;">APPLY NOW</button>
            </div>
        </div>
    `;
}

function createArtistsSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-palette"></i> Artists</h1>
                <p>Discover talented artists</p>
            </div>
        </header>
        <div class="courses-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-user-circle" style="font-size: 3rem; color: white;"></i>
                    </div>
                    <div class="course-content">
                        <h4>Sarah Johnson</h4>
                        <p>Contemporary Artist | 50+ Artworks</p>
                        <button class="course-btn">VIEW PROFILE</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400') center/cover; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-user-circle" style="font-size: 3rem; color: white;"></i>
                    </div>
                    <div class="course-content">
                        <h4>Michael Chen</h4>
                        <p>Digital Artist | 35+ Artworks</p>
                        <button class="course-btn">VIEW PROFILE</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createSupportedSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-heart"></i> Supported Art</h1>
                <p>Art pieces you have supported</p>
            </div>
        </header>
        <div class="courses-section">
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-image" style="background: url('https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400') center/cover;"></div>
                    <div class="course-content">
                        <h4>Abstract Dreams</h4>
                        <p>Supported on Jan 20, 2024</p>
                        <button class="course-btn">VIEW</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createAuctionSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-gavel"></i> Auction Stats</h1>
                <p>View auction statistics and history</p>
            </div>
        </header>
        <div class="dashboard-grid">
            <div class="stats-card">
                <h3>Auction Overview</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-label"><i class="fas fa-chart-line"></i> Active Bids</span>
                        <span class="stat-value">12</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label"><i class="fas fa-trophy"></i> Won Auctions</span>
                        <span class="stat-value">5</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function createCartSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-shopping-cart"></i> Your Cart</h1>
                <p>Review your selected items</p>
            </div>
        </header>
        <div class="documents-section">
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-shopping-cart" style="font-size: 5rem; color: #9ca3af; margin-bottom: 2rem;"></i>
                <h2>Your cart is empty</h2>
                <p style="margin: 1rem 0 2rem; color: #6b7280;">Start adding items to your cart</p>
                <button class="btn-primary" style="padding: 1rem 2rem;">BROWSE MARKETPLACE</button>
            </div>
        </div>
    `;
}

function createTourSection() {
    return `
        <header class="dashboard-header">
            <div class="header-content">
                <h1><i class="fas fa-route"></i> Platform Tour</h1>
                <p>Take a guided tour of the platform</p>
            </div>
        </header>
        <div class="profile-section">
            <div style="text-align: center; padding: 3rem;">
                <i class="fas fa-map-marked-alt" style="font-size: 5rem; color: #10b981; margin-bottom: 2rem;"></i>
                <h2>Welcome to NextGen Innovators</h2>
                <p style="margin: 1rem 0 2rem;">Let us show you around the platform</p>
                <button class="btn-primary" style="padding: 1rem 2rem;">START TOUR</button>
            </div>
        </div>
    `;
}

// Tab switching
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Button click handlers
    const editProfileBtn = document.querySelector('.edit-profile-btn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', () => {
            alert('Edit profile functionality would open here');
        });
    }
    
    const uploadBtn = document.querySelector('.upload-btn');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.pdf,.jpg,.jpeg,.png';
            input.onchange = (e) => {
                alert(`File "${e.target.files[0].name}" selected for upload`);
            };
            input.click();
        });
    }
    
    const courseBtns = document.querySelectorAll('.course-btn');
    courseBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const courseName = this.closest('.course-content').querySelector('h4').textContent;
            alert(`Opening course: ${courseName}`);
        });
    });
    
    const accountBtns = document.querySelectorAll('.btn-secondary');
    accountBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert(`${this.textContent} page would open here`);
        });
    });
    
    // Connect buttons
    const connectBtns = document.querySelectorAll('.connect-btn');
    connectBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = 'Connected';
            this.style.background = '#10b981';
            this.disabled = true;
        });
    });
    
    // Continue buttons
    const continueBtns = document.querySelectorAll('.continue-btn');
    continueBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Continuing with this step...');
        });
    });
    
    // Save button
    const saveBtn = document.querySelector('.save-btn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check"></i> Saved!';
                setTimeout(() => {
                    this.innerHTML = 'Save and continue';
                    this.disabled = false;
                }, 2000);
            }, 1500);
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        const sidebar = document.querySelector('.sidebar');
        const toggle = document.querySelector('.mobile-sidebar-toggle');
        
        if (window.innerWidth <= 768 && sidebar && toggle) {
            if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
});
