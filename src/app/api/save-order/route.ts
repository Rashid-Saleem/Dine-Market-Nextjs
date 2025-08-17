import { cartprod, db,ordertable} from "@/app/lib/drizzle";
import { NextRequest,NextResponse } from "next/server";
import {v4 as uuid} from "uuid"
import { cookies } from "next/headers";
import { request } from "http";
import { InferModel, eq } from 'drizzle-orm';

export const POST  = async (request:NextRequest) =>{
const req=await request.json();
console.log("equest",req);
const uid=uuid();
const setcokie= cookies();
const us_id=cookies().get("us_id");
if(!us_id)
{
  setcokie.set("us_id",uid);
}
try{
  // console.log("This is requested",req);
    const r = await db.insert(ordertable).values({    
      order_title:req.order_title,
      order_description:req.order_description,
      order_email:req.order_email,
      us_id:cookies().get("us_id")?.value as string,
      order_phone:req.order_phone,
      order_price:req.order_price,
      order_quantity:req.order_quantity
});
return NextResponse.json({r})
}
catch (error:any){

  console.log(error);
  return  NextResponse.json({message: "Something went wrong", error})
}
}

export const  GET=async (request:NextRequest)=>{

  const res= await request.json();
const us_id=cookies().get("us_id");
const userid=us_id?.value;
  try{

    const getdata= await db.select().from(ordertable).where(eq(ordertable.us_id,userid as string));
    const aa= NextResponse.json({getdata})
    console.log("the get api is"+aa);
    return  aa;

  }
catch(error:any)
{
  return NextResponse.json({message:"Something went wrong",error})
}

}






















  //  order_title:req.order_title,
              //    order_description:req.order_description,
              //   order_email:req.order_email,
              //   order_phone:req.order_phone,
              //   order_price:req.order_price,
              //   order_quantity:req.order_quantity
//         const req= await request.json();
//     try {
//         const insrt= db.insert(ordertable).values({
//             order_title:req.order_title,
//             order_description:req.order_description,
//             order_email:req.order_email,
//             order_phone:req.order_phone,
//             order_price:req.order_price,
//             order_quantity:req.order_quantity
//         });

//         return NextResponse.json({insrt});

//     }

//     catch (error:any)
//     {
//         return NextResponse.json({message:"Something went wrong"},error);
//     }
// }
