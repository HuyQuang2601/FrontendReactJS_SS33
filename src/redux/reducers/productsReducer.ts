const initialState = {
  products: [
    {
      id: 1,
      name: "Pizza",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti",
      price: 10,
      stock: 50,
      image: "https://watermark.lovepik.com/photo/50071/5098.jpg_wh1200.jpg"
    },
    {
      id: 2,
      name: "Hamburger", 
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti",
      price: 15,
      stock: 30,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=100&h=75&fit=crop"
    },
    {
      id: 3,
      name: "Bread",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti", 
      price: 20,
      stock: 25,
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=100&h=75&fit=crop"
    },
    {
      id: 4,
      name: "Cake",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. At dicta aperesse veniam repellat unde debitis quisquam magnam magna ut deleniti",
      price: 10,
      stock: 20,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=100&h=75&fit=crop"
    }
  ]
};

const productsReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'GET_PRODUCTS':
      return {
        ...state,
        products: action.payload
      };
    
    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload]
      };
    
    default:
      return state;
  }
};

export default productsReducer;