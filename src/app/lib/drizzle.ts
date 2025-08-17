import {pgTable,varchar,integer,serial} from "drizzle-orm/pg-core"
import {drizzle} from "drizzle-orm/vercel-postgres"
import {sql} from "@vercel/postgres"
//  export const carttable=pgTable("cart",{
//     id: serial("id").primaryKey(),
//     us_id: varchar("us_id",{length:255}).notNull(),
//     prod_id:varchar("prod_id",{length:255}).notNull(),
//     quantity_product: integer("quantity_product").notNull()

// })
export const ordertable =pgTable("tbl_order",{
    order_id: serial("id").primaryKey(),
    order_title: varchar("order_title",{length:100}).notNull(),
    order_description: varchar("order_description",{length:100}).notNull(),
    order_email:varchar("order_email",{length:100}).notNull(),
    us_id: varchar("us_id",{length:100}).notNull(),
    order_phone: varchar("order_phone",{length:100}).notNull(),
    order_price: varchar("order_price",{length:100}).notNull(),
    order_quantity:varchar("order_quantity",{length:100}).notNull()
    
})

export const cartprod =pgTable("cartproducts",{
    id: serial("id").primaryKey(),
    us_id: varchar("us_id",{length:255}).notNull(),
    prod_title: varchar("prod_title",{length:255}).notNull(),
    prod_description:varchar("prod_description",{length:255}).notNull(),
    img_url: varchar("img_url",{length:255}).notNull(),
    prod_price:integer("prod_price").notNull(),
    prod_quantity: integer("prod_quantity").notNull(),
    prod_id: varchar("prod_id")
})






export const db= drizzle(sql);

