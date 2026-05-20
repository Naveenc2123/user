
import { NextResponse } from 'next/server';
let cartItems = []; 

export async function GET() {
  return NextResponse.json({ cart: cartItems });
}

export async function POST(request) {
    
    const body = await request.json();
    console.log("body----->",body);

    const quantity=body?.items[0]?.quantity;
    const productId=body?.items[0]?.id;

    cartItems.push({ productId, quantity });
     console.log(cartItems);

  return NextResponse.json({ message: "Item added to cart", cart: cartItems }, { status: 200 });
}
