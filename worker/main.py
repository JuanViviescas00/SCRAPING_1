import asyncio
from scraper import scrape_all
from api_client import send_products

async def main():
    products = await scrape_all()
    print(f"Productos encontrados: {len(products)}")
    await send_products(products)

if __name__ == "__main__":
    asyncio.run(main())
