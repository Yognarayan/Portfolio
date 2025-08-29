// JavaScript for Full Stack Development demo
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('fullStackDemo');
    const responseDiv = document.getElementById('demoResponse');
    const responseContent = responseDiv.querySelector('.response-content');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data (simulating frontend data collection)
        const formData = new FormData(form);
        const userName = formData.get('userName');
        const userMessage = formData.get('userMessage');
        
        // Simulate processing time (like a server request)
        const submitButton = form.querySelector('button[type="submit"]');
        submitButton.textContent = 'Processing...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            // Simulate backend processing and response
            const timestamp = new Date().toLocaleString();
            const processedData = {
                user: userName,
                message: userMessage,
                processed_at: timestamp,
                status: 'success',
                response_id: Math.random().toString(36).substr(2, 9)
            };
            
            // Display the "server response"
            responseContent.innerHTML = `
                <strong>Request processed successfully!</strong><br>
                <strong>User:</strong> ${processedData.user}<br>
                <strong>Message:</strong> "${processedData.message}"<br>
                <strong>Processed at:</strong> ${processedData.processed_at}<br>
                <strong>Response ID:</strong> ${processedData.response_id}<br>
                <strong>Status:</strong> ${processedData.status}
            `;
            
            responseDiv.style.display = 'block';
            
            // Reset button
            submitButton.textContent = 'Process Request';
            submitButton.disabled = false;
            
            // Scroll to response
            responseDiv.scrollIntoView({ behavior: 'smooth' });
            
        }, 1500); // Simulate 1.5 second processing time
    });

    // Add some console logging to demonstrate JavaScript concepts
    console.log('Full Stack Demo JavaScript loaded');
    console.log('This demonstrates:');
    console.log('1. DOM manipulation');
    console.log('2. Event handling');
    console.log('3. Form data processing');
    console.log('4. Simulated asynchronous operations');
});
