import json
import os
from pathlib import Path
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

ROOT = Path(__file__).resolve().parent.parent
META = json.loads((ROOT / "out" / "daily_meta.json").read_text())
VIDEO_PATH = ROOT / "out" / "daily-short.mp4"

creds = Credentials(
    token=None,
    refresh_token=os.environ["YT_REFRESH_TOKEN"],
    token_uri="https://oauth2.googleapis.com/token",
    client_id=os.environ["YT_CLIENT_ID"],
    client_secret=os.environ["YT_CLIENT_SECRET"],
    scopes=["https://www.googleapis.com/auth/youtube.upload"],
)

youtube = build("youtube", "v3", credentials=creds)

title = f"{META['title'][:88]} #Shorts"
description = (
    f"{META['title']}\n\n"
    "Watch until the twist at the end!\n"
    "#Shorts #RobloxShorts #RobloxStories #InThisTown #Animation"
)

body = {
    "snippet": {
        "title": title,
        "description": description,
        "tags": ["Shorts", "Roblox", "RobloxShorts", "InThisTown", "Story"],
        "categoryId": "24",
    },
    "status": {
        "privacyStatus": os.environ.get("YT_PRIVACY", "public"),
        "selfDeclaredMadeForKids": False,
    },
}

media = MediaFileUpload(str(VIDEO_PATH), chunksize=4 * 1024 * 1024, resumable=True)
request = youtube.videos().insert(part="snippet,status", body=body, media_body=media)

response = None
while response is None:
    status, response = request.next_chunk()
    if status:
        print(f"Upload progress: {int(status.progress() * 100)}%", flush=True)

print(f"Uploaded successfully! Video ID: {response['id']} -> https://youtube.com/shorts/{response['id']}")
