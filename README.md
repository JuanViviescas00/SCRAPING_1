# Monitor Ecommerce

## MongoDB

mongodb://localhost:27017/monitor_ecommerce

## Instalar API

cd api
npm install

Crear .env:

PORT=3000
MONGO_URI=mongodb://localhost:27017/monitor_ecommerce

Ejecutar:

npm run dev

## Instalar Worker

cd worker
pip install -r requirements.txt
playwright install

Crear .env:

API_URL=http://localhost:3000

Ejecutar:

python main.py
