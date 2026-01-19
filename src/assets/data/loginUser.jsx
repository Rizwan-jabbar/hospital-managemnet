let stored = null;
try {
	stored = typeof window !== 'undefined' && localStorage.getItem('loginUser') ? JSON.parse(localStorage.getItem('loginUser')) : null;
} catch (e) {
	stored = null;
}

// Demo fallback for development — change or remove when real auth is wired.
const demoUser = {
	role: 'user',
	patientId: 'P-1001',
	fullName: 'Demo Patient'
};

const loginUser = stored || demoUser;
export default loginUser;