export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

const initialState: Product[] = [
  { id: 1, name: "Pizza", description: "Bánh dẹt, nướng trong lò, phủ phô mai, sốt cà chua và nhiều loại topping (thịt, rau, hải sản).", price: 30, image: "https://img.freepik.com/free-psd/delicious-pepperoni-pizza-culinary-delight_632498-24206.jpg?semt=ais_incoming&w=740&q=80" },
  { id: 2, name: "Hamburger", description: "Bánh mì kẹp thịt xay nướng, thường có rau, phô mai, sốt ăn kèm.", price: 15, image: "https://media.istockphoto.com/id/520410807/vi/anh/cheeseburger.jpg?s=612x612&w=0&k=20&c=J0se1swqRYGoRzrKmYC_jeOcjz4UWFTj7WcsiHsHcLc=" },
  { id: 3, name: "Bread", description: "Bánh mì nướng giòn, thường được ăn kèm với bơ và mứt hoặc phô mai hoặc kẹp trung với nhiều loại thịt và rau.", price: 20, image: "https://t4.ftcdn.net/jpg/02/54/17/41/360_F_254174127_PqpyCkSTaz9bUfBVVt2rd0tftsmM4XvJ.jpg" },
  { id: 4, name: "Cake", description: "Bánh ngọt mềm, thường dùng bột mì, trứng, bơ, đường, có nhiều loại (kem, bông lan, mousse).", price: 10, image: "https://cdn.pixabay.com/photo/2016/02/29/00/19/cake-1227842_1280.jpg" },
];


export default function productsReducer(state = initialState) {
  return state;
}
