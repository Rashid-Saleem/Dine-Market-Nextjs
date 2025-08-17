import { db,cartprod } from "@/app/lib/drizzle";
import { NextRequest,NextResponse } from "next/server";
import {v4 as uuid} from "uuid"
import { cookies } from "next/headers";
import { request } from "http";
import { InferModel, eq } from 'drizzle-orm';
import { drizzle } from "drizzle-orm/vercel-postgres";
// cookies().get("us_id")?.value

// fetch(`http://localhost:3000/api/cart?us_id=${cookies().get("us_id")?.value}`)

export const GET= async (request:NextRequest) => {
    try  {
      const us_id =cookies().get("us_id")
      const userid = us_id?.value;
      console.log(us_id?.value)
            // const res =  await db.select().from(carttable).where(eq (carttable.us_id,uid));
            const res =  await db.select().from(cartprod).where(eq(cartprod.us_id, userid as string));
           // const res =  await db.select().from(cartprod);
            
            console.log(res);
          return NextResponse.json({
            status: 'success',
            data:  res,
            code: '200'    
          });  
            // return NextResponse.json({res});
            
    }
    catch (error){

        console.log(error);
        return NextResponse.json({message:"SOMETHING WENT WRONG"});
    }
} 

export const POST = async (request:NextRequest) =>{
        console.log(request, "res call")
            const req= await request.json();
            const uid = uuid();//this uuid will generate  id of user which is using browser
            const setcokiees =cookies();
            const us_id=cookies().get("us_id")
              console.log(us_id)
            if(!us_id)
            {
                setcokiees.set("us_id",uid);
      
            }
    try{
  //   const res=  await drizzle(cartprod)
  // .insert({
  //   prod_title:req.prod_title,
  //   prod_description: req.prod_description,
  //   img_url:req.img_url,
  //   prod_price:req.prod_price,
  //   prod_quantity:req.prod_quantity,
  //   us_id:cookies().get("us_id")?.value as string
  // })
  // .onConflict(['us_id', 'prod_title'])
  // .doUpdate({
  //   prod_quantity: cartprod.prod_quantity + drizzle.excluded.quantity
  // })
  // .execute();
      
      const res= await db.insert(cartprod).values({
       
        prod_title:req.prod_title,
        prod_description: req.prod_description,
        img_url:req.img_url,
        prod_price:req.prod_price,
        prod_quantity:req.prod_quantity,
        us_id:cookies().get("us_id")?.value as string,
        prod_id:req.prod_id
      });
      return NextResponse.json({res})
    }
    catch (error:any){

          console.log(error);
          return  NextResponse.json({message: "Something went wrong", error})
    }
}


export const DELETE= async (request:NextRequest) => {
  try  {
    const us_id =cookies().get("us_id")
    const userid = us_id?.value;
    console.log(us_id?.value)

     const del= await db.delete(cartprod).where(eq(cartprod.us_id,userid as string)).returning();
      console.log('deleted product is' + JSON.stringify(del));
  return NextResponse.json(JSON.stringify({
    status: 'success',
    data: del,
    code: '200'    
}));    
return NextResponse.json({del});
}
catch (error) {
console.log('error occured');
}
}



//canbe used if some problem occur
// export const POST = async (request:NextRequest) =>{
//   console.log(request, "res call")
//       const req= await request.json();
//       const uid = uuid();//this uuid will generate  id of user which is using browser
//       const setcokiees =cookies();
//       const us_id=cookies().get("us_id")
//         console.log(us_id)
//       if(!us_id)
//       {
//           setcokiees.set("us_id",uid);
//           // localStorage.setItem('us_id', uid)
//       }
// try{

// const res= await db.insert(cartprod).values({
 
//   prod_title:req.prod_title,
//   prod_description: req.prod_description,
//   img_url:req.img_url,
//   prod_price:req.prod_price,
//   prod_quantity:req.prod_quantity,
//   us_id:cookies().get("us_id")?.value as string
// });
// return NextResponse.json({res})
// }
// catch (error:any){

//     console.log(error);
//     return  NextResponse.json({message: "Something went wrong", error})
// }
// }
