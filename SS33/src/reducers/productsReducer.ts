export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

const initialState: Product[] = [
  { id: 1, name: "Pizza", description: "Bánh dẹt, nướng trong lò, phủ phô mai, sốt cà chua và nhiều loại topping (thịt, rau, hải sản).", price: 30, image: "pizza.jpg" },
  { id: 2, name: "Hamburger", description: "Bánh mì kẹp thịt xay nướng, thường có rau, phô mai, sốt ăn kèm.", price: 15, image: "hamburger.jpg" },
  { id: 3, name: "Bread", description: "Bánh mì nướng giòn, thường được ăn kèm với bơ và mứt hoặc phô mai hoặc kẹp trung với nhiều loại thịt và rau.", price: 20, image: "bread.jpg" },
  { id: 4, name: "Sausage", description: "Xúc xích, thực phẩm chế biến từ thịt, thường được ăn kèm với bánh mì hoặc cơm.", price: 5, image: "sausage.jpg" },
  { id: 5, name: "Cake", description: "Bánh ngọt mềm, thường dùng bột mì, trứng, bơ, đường, có nhiều loại (kem, bông lan, mousse).", price: 10, image: "cake.jpg" },
  { id: 6, name: "Ice Cream", description: "Kem lạnh, thường được làm từ sữa, đường và các hương liệu khác.", price: 12, image: "ice_cream.jpg" },
  { id: 7, name: "Coffee", description: "Cà phê, đồ uống làm từ hạt cà phê rang xay, có thể pha với nước nóng hoặc lạnh.", price: 8, image: "coffee.jpg" },
];


export default function productsReducer(state = initialState) {
  return state;
}
