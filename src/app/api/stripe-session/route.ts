import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";


const key = process.env.STRIPE_SECRET_KEY || "";

const stripe = new Stripe(key, {
  apiVersion: "2022-11-15"
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  try {
    if (body.length > 0) {
      // Create Checkout Sessions from body params.
      const session = await stripe.checkout.sessions.create({
        submit_type: 'pay',
        mode: 'payment',
        payment_method_types: ['card'],
        billing_address_collection: 'auto',
        shipping_options: [
          { shipping_rate: "shr_1NVJ9AFmrwGP00AXWCTBhA4w" },
          { shipping_rate: "shr_1NVJ7ZFmrwGP00AXO0eWRZSQ" }
        ],
        invoice_creation: {
          enabled: true,
        },
        // Correctly map the items to Stripe's format using the data from the frontend
        line_items: body.map((item: any) => {
          return {
            price_data: {
              currency: "pkr",
              product_data: {
                name: item.name,
                description: item.description,
                images: [item.imageUrl], // Use the imageUrl from the frontend
              },
              unit_amount: item.price * 100, // Stripe expects the amount in cents/paisa
            },
            quantity: item.quantity,
            adjustable_quantity: {
              enabled: true,
              minimum: 1,
              maximum: 10,
            },
          };
        }),
        phone_number_collection: {
          enabled: true,
        },
        success_url: `${request.headers.get("origin")}/success`,
        cancel_url: `${request.headers.get("origin")}/cartcomponent`,
      });
      
      console.log(session); // Now this log will execute
      return NextResponse.json({ session });
    } else {
      return NextResponse.json({ message: "No Data Found" });
    }
  } catch (err: any) {
    console.log(err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}



// import { NextRequest,NextResponse } from "next/server";
// import Stripe from "stripe";


// const key=process.env.STRIPE_SECRET_KEY || "";

// const stripe=new Stripe(key,{
//     apiVersion: "2022-11-15"

// })



// export async function POST(request: NextRequest){

//     const body= await request.json();
//     console.log(body);
//     try {

//       if(body.length>0)
// {
//       // Create Checkout Sessions from body params.
//         const session = await stripe.checkout.sessions.create({
//           submit_type: 'pay',
//           mode: 'payment',
//           payment_method_types:['card'],
//           billing_address_collection: 'auto',
//           shipping_options:[
//             {shipping_rate:"shr_1NVJ9AFmrwGP00AXWCTBhA4w"},
//             {shipping_rate:"shr_1NVJ7ZFmrwGP00AXO0eWRZSQ"} ],
//             invoice_creation: {
//               enabled: true,
//             },
//             line_items: body.map((item:any)=>{
//               return {
//                 price_data:{
//                   currency:"pkr",
//                   product_data:{
//                     name: item.prod_title,
//                     description: item.prod_description,
//                     images: [],
//                     metadata: {}
//                   },
//                     unit_amount: item.prod_price * 100, 
//                 },
//                 quantity:item.prod_quantity,
//                 adjustable_quantity: {
//                   enabled: true,
//                   minimum: 1,
//                   maximum: 10,
//                 },         
//               };
//             }) ,
//             phone_number_collection: {
//               enabled: true,
//             },
//           success_url: `${request.headers.get("origin")}/success`,
//           cancel_url: `${request.headers.get("origin")}/cartcomponent`,
//         });
//         return NextResponse.json({session});
//         console.log(session);
//       }
//       else 
//           {
//             return NextResponse.json({message:"No Data Found"})
//           }
        
//       }
//        catch (err:any) {
//         console.log(err);
//         return NextResponse.json(err.message);
  
//       }

// }