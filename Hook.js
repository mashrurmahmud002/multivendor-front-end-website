import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { addtoCart, cartLength, createOrders, deleteProductsFromCart, deleteWishList, getCartItems, getCartItemsBasedOnUsers, getNewProductsByQuery, getProducts, getProductsByPagination, getProductsInfo, getQueryProducts, getWishList, getWishLIstBasedOnUsers, subtotal, toogleWishList, updateCartQuantity, vendorGroups } from "./Api"



 export const useGetProducts = ()=>{

    return useQuery({
        queryKey:['getProducts'],
        queryFn:async()=>{
          return  await getProducts()

        },
        
    })
}


export const useGetUpdatedCart = ()=>{
   const queryClient = useQueryClient();
   return useMutation({
    mutationFn: async (data) => {
      return await updateCartQuantity(data);
    },
    onSuccess:()=>{

      queryClient.invalidateQueries(['getCartProducts']);

    }
   })
}


export const useCreateOrders = ()=>{

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data) => {
      return await createOrders(data);
    },

    onSuccess:()=>{

      queryClient.invalidateQueries(['getOrderProducts']);
    }
  })
}

export const useDeleteProductsFromCart = ()=>{
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return await deleteProductsFromCart(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['getCartProducts']);
    },
  })
}

export const useSubtotal = ()=>{
    return useQuery({
        queryKey:['getSubtotal'],
        queryFn:async()=>{
          return  await subtotal()
        }
    })
}

export const useGetWishList = ()=>{
  return useQuery({
    queryKey:['getWishList'],
    queryFn:async()=>{
        return await getWishList()
    }
  })
}





export const useGetCartLength = (userId)=>{

   
  
    return useQuery({
        queryKey:['getCartProducts', userId],
        queryFn:async()=>{
          return  await cartLength()
        },
        enabled: !!userId,
        staleTime:0
    })
}

export const useGetProductsInfo = (id)=>{

    return useQuery({
        queryKey:['getProductsInfo'],
        queryFn:async()=>{
          return  await getProductsInfo(id)
        }
    })
}


export const useGetVendorGroups = ()=>{

    return useQuery({
        queryKey:['getVendorGroups'],
        queryFn:async()=>{
          return  await vendorGroups()
        }
    })
}

export const useGetCartsBasedOnUsers =(data)=>{

   return useQuery({
     queryKey:['getUserCarts', data],
     queryFn:async()=>{
        return await getCartItemsBasedOnUsers(data);
     },
     enabled: !!data,

   })
}
export const useGetWishListBasedOnUsers =(data)=>{

  return useQuery({
    queryKey:['getUserWishListUsers', data],
    queryFn:async()=>{
       return await getWishLIstBasedOnUsers(data);
    },
    enabled: !!data,
  })
}    

export const useGetNewProducts = (data)=>{
    
    return useQuery({
        queryKey:['getNewProducts', data],
        queryFn:async()=>{
          return  await getNewProductsByQuery(data)
        },
        onError: (error) => {
      // Catch backend error messages cleanly
      const message = error.response?.data?.message || 'Something went wrong';
      
    },
        
    })
}


export const useCreateAddtoCardProducts = ()=>{

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data) => {
          return await addtoCart(data);
        },

        onSuccess: () => {
          queryClient.invalidateQueries(['getCartProducts']);
        },

    })
    
   
}

export const useToggleWishLList = ()=>{
  const queryClient = useQueryClient()
   return useMutation({
    mutationFn:async(data)=>{
       return  toogleWishList(data)
    },
    onSuccess:()=>{
      queryClient.invalidateQueries(['getWishList'])
    }
     
   })
}


export const useDeleteWishList = ()=>{
   const queryClient = useQueryClient();
   return useMutation({
    mutationFn:async(data)=>{
       return deleteWishList(data)


    },
    onSuccess:()=>{
       queryClient.invalidateQueries(['getWishList'])
    }

   })
}


export const useGetCartProducts = (userId)=>{
  

   return  useQuery({
    queryKey:['getCartProducts', userId],
    queryFn:async()=>{
      const res = await getCartItems();
      
      return res
    },
    enabled: !!userId,
    staleTime:0
  
})

}

export const useGetProductsByQuery = ()=>{
  return useQuery({
    queryKey:['getProductsByQuery'],
    queryFn:async()=>{
      return await getNewProductsByQuery()
    }
  })
}

export const useGetAllProductsByQuery = (category)=>{
  
  return useQuery({
    queryKey:['getAllProductsByQuery', category],
    queryFn:async()=>{
      return await getQueryProducts(category);
    },
    enabled:!!category,
    staleTime:0
  })
}


export const useGetAllProductsByPagnation = (data, category) =>{

  return useQuery({
    queryKey:['getAllProductsByPagnation', data, category],
    queryFn:async()=>{
      return await  getProductsByPagination(data, category);
    },
    enabled:!!data,
   
    staleTime:0
  })
}