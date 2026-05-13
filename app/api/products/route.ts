//create 10 products  and return them as json response
//add id, name, category (tablet, smartphone) and price for each product

const products = [
  { id: 1, name: "iPhone", category: "Tablet", price: 1000 },
  { id: 2, name: "Samsung", category: "Smartphone", price: 800 },
  { id: 3, name: "Google Pixel", category: "Tablet", price: 600 },
  { id: 4, name: "OnePlus", category: "Smartphone", price: 500 },
  { id: 5, name: "Huawei", category: "Smartphone", price: 700 },
  { id: 6, name: "Xiaomi", category: "Tablet", price: 400 },
  { id: 7, name: "Sony", category: "Smartphone", price: 900 },
  { id: 8, name: "Nokia", category: "Smartphone", price: 300 },
  { id: 9, name: "Motorola", category: "Smartphone", price: 450 },
  { id: 10, name: "LG", category: "Tablet", price: 550 },
];

export async function GET() {
  return Response.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, category, price } = body;

  if (!name || !category || typeof price !== 'number' || price <= 0) {
    return Response.json({ message: 'Invalid product data.' }, { status: 400 });
  }

  const nextId = products.length > 0 ? Math.max(...products.map(item => item.id)) + 1 : 1;
  const newProduct = { id: nextId, name, category, price };
  products.unshift(newProduct);

  return Response.json(newProduct, { status: 201 });
}