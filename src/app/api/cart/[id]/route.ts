import { db,cartprod } from "@/app/lib/drizzle";
import { eq } from 'drizzle-orm';
import { NextResponse } from "next/server";


export async function DELETE(request: Request, { params } : { params : {id: string}}) {
    try {
        const id = params.id;
        console.log(id);
        const del= await db.delete(cartprod).where(eq(cartprod.prod_id,id)).returning();
        console.log('deleted product is' + JSON.stringify(del));
        return NextResponse.json(JSON.stringify({
            status: 'success',
            data: del,
            code: '200'    
        }));    
     }
        catch (error) {
        console.log('error occured');
    }
}