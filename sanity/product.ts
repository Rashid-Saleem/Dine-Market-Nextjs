export const product={
            name:"product",
            type:"document",
            title:"Product",
            fields:[
                {
                       
                    name:"id",
                    title:"Product Id",
                    type:"number"
                },
                    {
                       
                        name:"title",
                        title:"Product Title",
                        type:"string"
                    },
                    {
                        name:"Description",
                        title:"Product Description",
                        type:"string"
                    },
                    {
                        name:"gender",
                        title:"Product Gender",
                        type:"string"
                    },
                    {
                        name:"use_for",
                        title:"kid's content put here",
                        type:"string"
                    },
                    {
                        name:"image",
                        title:"Enter link of 1st image",
                        type:"string"
                    },
                    {
                        name:"image2",
                        title:"Enter link of 2nd image",
                        type:"string"
                    },
                    {
                        name:"image3",
                        title:"Enter link of 3rd image",
                        type:"string"
                    },
                    {
                        name:"price",
                        title:"Product Price",
                        type:"number"
                    },
                    {
                        name:"product_detail",
                        title:"Product Details",
                        type:"string"
                    },
                    {
                        name:"product_care",
                        title:"Product Care1",
                        type:"string"
                    },
                    {
                        name:"product_care2",
                        title:"Product Care2",
                        type:"string"
                    },
                    {
                        name:"product_care3",
                        title:"Product Care3",
                        type:"string"
                    },
                    {
                        name:"category",
                        title:"Product Category",
                        type:"reference",
                        to: [
                            {
                                type:"category"
                            }
                        ]
                    }

            ]





}