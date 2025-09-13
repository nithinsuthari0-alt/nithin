document.getElementById('run-button').addEventListener('click', async () => {
    const code = document.getElementById('code-input').value;
    const outputArea = document.getElementById('output-area');

    if (!code.trim()) {
        outputArea.textContent = 'Please enter some code to analyze.';
        return;
    }

    outputArea.textContent = 'Running code...';

    try {
        const response = await fetch('/run', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code: code }),
        });

        if (!response.ok) {
            throw new Error(HTTP error! Status: ${response.status});
        }

        const data = await response.json();
        
        // Display the results with some basic formatting
        let resultText = ✅ **Analysis Results:**\n;
        resultText += - **Syntax Check:** ${data.syntax_check}\n;
        resultText += - **Code Suggestions:**\n;
        if (data.suggestions.length > 0) {
            data.suggestions.forEach(s => resultText += `  - ${s}\n`);
        } else {
            resultText += `  - Your code looks great! 👍\n`;
        }

        outputArea.textContent = resultText;

    } catch (error) {
        outputArea.textContent = 🚨 **Error:** Could not connect to the server.\nDetails: ${error.message};
        console.error('Error:', error);
    }
});





JavaScript