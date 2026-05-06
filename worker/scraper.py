import asyncio
import random
from playwright.async_api import async_playwright

BASE_URL = "https://books.toscrape.com/catalogue/page-{}.html"

async def scrape_page(browser, page_number):
    products = []

    try:
        page = await browser.new_page()

        await asyncio.sleep(random.uniform(0.5, 2))

        response = await page.goto(BASE_URL.format(page_number))

        if response.status != 200:
            raise Exception(f"Status {response.status}")

        await page.wait_for_selector("article.product_pod")

        items = await page.query_selector_all("article.product_pod")

        for item in items:
            title_el = await item.query_selector("h3 a")
            price_el = await item.query_selector("p.price_color")
            stock_el = await item.query_selector("p.instock")

            title = await title_el.get_attribute("title")
            price = await price_el.inner_text()
            stock = await stock_el.inner_text()

            products.append({
                "title": title,
                "price": float(price.replace("£", "")) + random.randint(1, 5),
                "currency": "GBP",
                "in_stock": "In stock" in stock,
                "page": page_number
            })

        await page.close()
        return products

    except Exception as e:
        print(f"Error en pagina {page_number}: {e}")
        return []

async def scrape_all():
    all_products = []

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)

        tasks = [scrape_page(browser, i) for i in range(1, 6)]

        results = await asyncio.gather(*tasks, return_exceptions=True)

        for result in results:
            if isinstance(result, list):
                all_products.extend(result)

        await browser.close()

    return all_products
