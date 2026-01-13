console.log("JS file loaded");

// Wait for Office to be ready
Office.onReady(function(info) {
    console.log("Office.js ready - Host: " + info.host);
    
    // Setup event listeners
    setupEventListeners();
});

function setupEventListeners() {
    console.log("Setting up event listeners...");
    
    // Get Text button
    var getTextBtn = document.getElementById('btnGetText');
    if (getTextBtn) {
        getTextBtn.addEventListener('click', function() {
            console.log("📋 Get Text button clicked");
            getTextFromWord();
        });
    } else {
        console.error("❌ Get Text button not found");
    }
    
    // Improve button
    var improveBtn = document.getElementById('btnImprove');
    if (improveBtn) {
        improveBtn.addEventListener('click', function() {
            console.log("✨ Apply AI Changes button clicked");
            applyAIChanges();
        });
    } else {
        console.error("❌ Improve button not found");
    }
    
    // Replace button
    var replaceBtn = document.getElementById('btnReplace');
    if (replaceBtn) {
        replaceBtn.addEventListener('click', function() {
            console.log("🔄 Replace button clicked");
            replaceInWord();
        });
    }
    
    console.log("✅ Event listeners setup complete");
}

// Simple test function
function getTextFromWord() {
    console.log("Getting text from Word...");
    // For now, just show test text
    document.getElementById('textDisplay').textContent = "Test: The liability is $1,000,000.";
    document.getElementById('textInput').value = "The liability is $1,000,000.";
    console.log("✅ Test text added");
}

// AI function
async function applyAIChanges() {
    console.log("Starting AI processing...");
    
    const instruction = document.getElementById('instructionInput').value;
    const text = document.getElementById('textInput').value;
    
    console.log("Text:", text);
    console.log("Instruction:", instruction);
    
    if (!text) {
        console.error("❌ No text provided");
        showStatus("Please enter text", "error");
        return;
    }
    
    if (!instruction) {
        console.error("❌ No instruction provided");
        showStatus("Please enter instruction", "error");
        return;
    }
    
    try {
        console.log("📡 Sending request to API...");
        const response = await fetch('http://localhost:8000/api/improve/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                instruction: instruction
            })
        });
        
        console.log("Response status:", response.status);
        const data = await response.json();
        console.log("API response:", data);
        
        if (data.success) {
            document.getElementById('resultBox').textContent = data.revised_text;
            console.log("✅ AI processing complete");
            showStatus("AI processing complete!", "success");
        } else {
            console.error("❌ API error:", data.error);
            showStatus("Error: " + data.error, "error");
        }
        
    } catch (error) {
        console.error("❌ Fetch error:", error);
        showStatus("Connection error: " + error.message, "error");
    }
}

function showStatus(message, type) {
    const statusDiv = document.getElementById('statusMessage');
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    console.log("Status:", message);
    
    setTimeout(() => {
        statusDiv.textContent = '';
        statusDiv.className = 'status';
    }, 5000);
}

// Placeholder for Word functions
function replaceInWord() {
    console.log("Replace in Word function");
    showStatus("Replace function ready", "success");
}