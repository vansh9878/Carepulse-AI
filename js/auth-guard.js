// Protect Pages & Redirect based on roles

document.addEventListener('DOMContentLoaded', () => {
    // 1. Check if token & user exist
    const token = localStorage.getItem('token');
    const userString = localStorage.getItem('user');

    if (!token || !userString) {
        alert('Unauthorized! Redirecting to login.');
        window.location.href = 'sample-login.html';
        return;
    }

    const user = JSON.parse(userString);
    const currentPage = window.location.pathname.toLowerCase();
    
    // 2. Protect route specifically if checking role
    if (currentPage.includes('admin') && user.role !== 'admin') {
        alert('Access denied! Only admins can view this page.');
        window.location.href = 'sample-login.html';
    }
    if (currentPage.includes('doctor') && user.role !== 'doctor') {
        alert('Access denied! Only doctors can view this page.');
        window.location.href = 'sample-login.html';
    }
    if (currentPage.includes('patient') && user.role !== 'patient') {
        alert('Access denied! Only patients can view this page.');
        window.location.href = 'sample-login.html';
    }
});

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'sample-login.html';
}
