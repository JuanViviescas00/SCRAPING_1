import httpx
import os
import json
from dotenv import load_dotenv
from datetime import datetime

load_dotenv()

API_URL = os.getenv("API_URL")

async def send_products(products):
    payload = {
        "source": "books.toscrape",
        "products": products
    }

    retries = 3

    for attempt in range(retries):
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    f"{API_URL}/snapshots",
                    json=payload
                )

                if response.status_code == 201:
                    print(response.json())
                    return

        except Exception as e:
            print(f"Intento {attempt + 1} fallido: {e}")

    save_backup(payload)

def save_backup(payload):
    os.makedirs("failed_payloads", exist_ok=True)

    filename = datetime.now().strftime("failed_%Y%m%d_%H%M%S.json")

    with open(f"failed_payloads/{filename}", "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
