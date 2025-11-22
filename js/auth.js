// Authentication redirect function
function redirectToDashboard(userType) {
    // Simulate authentication delay
    const btn = event.target.closest('button');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
    
    setTimeout(() => {
        window.location.href = `${userType}-dashboard.html`;
    }, 1500);
}

// Add loading animation styles
const style = document.createElement('style');
style.textContent = `
    button:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
    
    .fa-spin {
        animation: fa-spin 1s infinite linear;
    }
    
    @keyframes fa-spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
