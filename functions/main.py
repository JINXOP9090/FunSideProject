# main.py
import json
import os
from firebase_functions import scheduler_fn
from firebase_admin import initialize_app, firestore
import anthropic

# Initialize Firebase Admin SDK
# Admin SDK bypasses client Security Rules, letting us freely overwrite the boss.
initialize_app()
db = firestore.client()

# We pull our API key securely from Firebase Secret Manager / Environment Variables
anthropic_client = anthropic.Anthropic(
    api_key=os.environ.get("ANTHROPIC_API_KEY")
)

@scheduler_fn.on_schedule(schedule="every monday 00:00", timezone="UTC")
def generate_weekly_boss(event: scheduler_fn.ScheduledEvent) -> None:
    """
    Cloud Function (2nd Gen) that triggers once a week automatically.
    1. Grabs the number of users to determine HP.
    2. Calls Anthropic Claude to generate a raw JSON boss.
    3. Overwrites the active_raid/current_boss document.
    """
    print("Initiating weekly Glitch Dungeon Boss Generation...")

    # 1. Dynamically calculate Max HP based on total active users
    try:
        users_ref = db.collection('users')
        agg_query = users_ref.count()
        agg_result = agg_query.get()
        
        active_user_count = 1  # Base safeguard
        for result in agg_result:
            active_user_count = result[0].value
            
        if active_user_count == 0:
            active_user_count = 1
    except Exception as e:
        print(f"Error executing count query: {e}. Defaulting to 5 users.")
        active_user_count = 5

    # Algorithm: 5,000 HP required per player
    designated_max_hp = active_user_count * 5000

    # 2. Ping Claude for Boss Generation
    prompt = f"""
    You are the AI game master for a web application called 'The Glitch Dungeon'.
    Generate a new dark tech-themed, cyberpunk boss.
    The weakness must be exactly ONE of these subjects: Mathematics, Physics, Computer Science, Literature, History.
    The max HP MUST be exactly {designated_max_hp}.
    
    Return ONLY a raw JSON object with no markdown formatting or natural language. It must match this schema exactly:
    {{
        "name": "[Randomized Cyberpunk Boss Name]",
        "lore": "A 2-3 sentence dark tech-themed backstory about rogue systems or digital corruption.",
        "weakness": "[Selected Subject]",
        "maxHp": {designated_max_hp},
        "currentHp": {designated_max_hp},
        "status": "active"
    }}
    """

    try:
        # We use Haiku or Sonnet for fast, cheap, perfect JSON generation
        response = anthropic_client.messages.create(
            model="claude-3-haiku-20240307",
            max_tokens=400,
            temperature=0.8,
            messages=[
                {"role": "user", "content": prompt}
            ]
        )
        
        raw_output = response.content[0].text
        
        # Clean up the output in case Claude wraps it in ```json blocks
        if "```json" in raw_output:
            raw_output = raw_output.split("```json")[1].split("```")[0].strip()
        elif "```" in raw_output:
            raw_output = raw_output.split("```")[1].split("```")[0].strip()

        boss_data = json.loads(raw_output)
        print(f"Successfully generated Boss: {boss_data['name']}")

        # 3. Overwrite the Firestore Database with the new boss
        raid_ref = db.collection('active_raid').document('current_boss')
        raid_ref.set(boss_data)

        print("Glitch Dungeon reset complete. New raid is live.")

    except Exception as e:
        print(f"Failed to generate or save boss: {e}")
