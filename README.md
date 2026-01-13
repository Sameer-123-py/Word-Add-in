# Vibe Legal - AI-Powered Word Add-in for Professionals

Vibe Legal is a Microsoft Word Add-in that helps legal professionals review and negotiate contracts using AI. It works directly inside Microsoft Word Online — just ask for changes in plain English and watch them appear as tracked changes.

## 🚀 Features

- **AI-Powered Contract Review**: Modify legal documents using natural language
- **Tracked Changes**: All edits appear as proper tracked changes in Word
- **Multiple AI Providers**: Support for OpenAI GPT and Google Gemini
- **Legal-Specific Prompts**: Optimized for legal drafting and terminology
- **One-Click Integration**: Works directly in Word Online

## 📋 Prerequisites

- Python 3.8 or higher
- Microsoft 365 account (Word Online)
- OpenAI API key (or Google Gemini API key)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Sameer-123-py/Word-Add-in.git
cd Word-Add-in

## 🚀 Running the Application

# Terminal 1 - Django Server:
python manage.py runserver 8000

# Terminal 2 - Frontend Server (Port 9000):
# Navigate to static/addin folder
cd Word-Add-in/static/addin

# Start Python HTTP server
python -m http.server 9000
