import App from './App.svelte';

// Initialize the app when DOM is ready
function initApp() {
	if (typeof document === 'undefined' || !document.body) {
		console.error('Document or body not available');
		return;
	}
	
	try {
		console.log('Initializing Svelte app...');
		const app = new App({
			target: document.body,
		});
		console.log('App initialized successfully', app);
	} catch (error) {
		console.error('Error initializing app:', error);
		const errorDiv = document.createElement('div');
		errorDiv.style.cssText = 'padding: 20px; font-family: monospace; color: red; background: #fee; border: 2px solid red; margin: 20px;';
		errorDiv.innerHTML = '<h1>Error Loading App</h1><pre>' + error.toString() + '</pre><pre>' + (error.stack || 'No stack trace') + '</pre>';
		document.body.appendChild(errorDiv);
	}
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initApp);
} else {
	initApp();
}