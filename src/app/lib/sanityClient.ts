import { createClient } from "next-sanity";
import { useCdn } from "../../../sanity/env";

export const client=createClient(
    {
        apiVersion:"v2023-05-30",
        dataset:"production",
        projectId:process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        token:process.env.SANITY_ACCESS_TOKEN,
        useCdn:true
    }


    
)
