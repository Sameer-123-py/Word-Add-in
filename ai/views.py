import openai
import json
import re
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST

# OpenAI setup
try:
    openai.api_key = settings.OPENAI_API_KEY
except:
    pass

@csrf_exempt
def test_api(request):
    """Test endpoint"""
    return JsonResponse({
        'success': True,
        'message': '✅ Legal AI API is running!',
        'status': 'Ready'
    })

@csrf_exempt
def get_selected_text(request):
    """For Word text selection"""
    return JsonResponse({
        'success': True,
        'message': 'Text selection endpoint ready',
        'note': 'Called from Word add-in'
    })

@csrf_exempt
@require_POST
def improve_text(request):
    """Main AI endpoint with REAL OpenAI"""
    try:
        # Parse request
        data = json.loads(request.body.decode('utf-8'))
        original_text = data.get('text', '').strip()
        instruction = data.get('instruction', '').strip()
        
        # Validate
        if not original_text:
            return JsonResponse({'success': False, 'error': 'No text provided'})
        
        if not instruction:
            return JsonResponse({'success': False, 'error': 'No instruction provided'})
        
        # Create LEGAL-SPECIFIC prompt
        prompt = f"""You are an expert legal drafting assistant. Modify the legal text according to instruction.

ORIGINAL TEXT:
{original_text}

USER INSTRUCTION:
{instruction}

CRITICAL RULES FOR LEGAL DRAFTING:
1. Apply ONLY the requested changes - nothing more, nothing less
2. Preserve ALL legal formatting, numbering, and structure
3. Keep defined terms EXACTLY as they are (e.g., "Client", "Consultant", "Parties")
4. Maintain the same legal tone and style
5. Do NOT add explanations, comments, or markdown
6. Output ONLY the revised legal text

REVISED LEGAL TEXT:"""
        
        # Call REAL OpenAI API
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",  # or "gpt-4" if available
            messages=[
                {"role": "system", "content": "You are a senior legal drafter with 20+ years experience in contract law."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,  # Low temperature for consistent legal drafting
            max_tokens=1000
        )
        
        # Get response
        revised_text = response.choices[0].message.content.strip()
        
        # Clean response
        revised_text = re.sub(r'^```[\w]*\n?', '', revised_text)
        revised_text = re.sub(r'\n?```$', '', revised_text)
        revised_text = revised_text.strip()
        
        return JsonResponse({
            'success': True,
            'original_text': original_text,
            'revised_text': revised_text,
            'instruction': instruction,
            'model': 'gpt-3.5-turbo'
        })
        
    except Exception as e:
        return JsonResponse({
            'success': False,
            'error': f'AI Error: {str(e)}'
        })