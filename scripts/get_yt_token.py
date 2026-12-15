"""One-time helper to generate your YT_REFRESH_TOKEN.
Run locally:
  pip install google-auth-oauthlib
  python scripts/get_yt_token.py
"""
import json
from google_auth_oauthlib.flow import InstalledAppFlow

SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]

client_id = input("Enter YT_CLIENT_ID: ").strip()
client_secret = input("Enter YT_CLIENT_SECRET: ").strip()

flow = InstalledAppFlow.from_client_config(
    {
        "installed": {
            "client_id": client_id,
            "client_secret": client_secret,
            "auth_uri": "https://accounts.google.com/o/oauth2/auth",
            "token_uri": "https://oauth2.googleapis.com/token",
            "redirect_uris": ["http://localhost"],
        }
    },
    scopes=SCOPES,
)
creds = flow.run_local_server(port=0)
print("\n=== SAVE THIS SECRET IN GITHUB ===")
print("YT_REFRESH_TOKEN =", creds.refresh_token)
