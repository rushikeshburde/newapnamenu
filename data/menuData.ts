export interface MenuItem {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    isVeg: boolean;
    isSpecial?: boolean;
}

export const menuData: MenuItem[] = [
    {
        id: "1",
        name: "Paneer Tikka",
        description: "Cottage cheese marinated in spices, grilled to perfection",
        price: 180,
        image: "/images/features/digital-menu.png",
        category: "Starters",
        isVeg: true,
        isSpecial: true
    },
    {
        id: "2",
        name: "Chicken 65",
        description: "Spicy fried chicken with curry leaves",
        price: 220,
        image: "/images/features/digital-menu.png",
        category: "Starters",
        isVeg: false
    },
    {
        id: "3",
        name: "Veg Spring Rolls",
        description: "Crispy rolls filled with vegetables",
        price: 140,
        image: "/images/features/digital-menu.png",
        category: "Starters",
        isVeg: true
    },
    {
        id: "4",
        name: "Paneer Butter Masala",
        description: "Rich tomato gravy with butter & cream",
        price: 240,
        image: "/images/features/digital-menu.png",
        category: "Main Course",
        isVeg: true,
        isSpecial: true
    },
    {
        id: "5",
        name: "Butter Chicken",
        description: "Tender chicken in creamy tomato sauce",
        price: 280,
        image: "/images/features/digital-menu.png",
        category: "Main Course",
        isVeg: false
    },
    {
        id: "6",
        name: "Dal Makhani",
        description: "Black lentils cooked overnight with butter",
        price: 200,
        image: "/images/features/digital-menu.png",
        category: "Main Course",
        isVeg: true
    },
    {
        id: "7",
        name: "Kadai Paneer",
        description: "Cottage cheese with bell peppers in spicy gravy",
        price: 230,
        image: "/images/features/digital-menu.png",
        category: "Main Course",
        isVeg: true
    },
    {
        id: "8",
        name: "Garlic Naan",
        description: "Soft bread topped with garlic & butter",
        price: 60,
        image: "/images/features/digital-menu.png",
        category: "Breads",
        isVeg: true
    },
    {
        id: "9",
        name: "Butter Naan",
        description: "Classic Indian flatbread with butter",
        price: 50,
        image: "/images/features/digital-menu.png",
        category: "Breads",
        isVeg: true
    },
    {
        id: "10",
        name: "Tandoori Roti",
        description: "Whole wheat bread from tandoor",
        price: 40,
        image: "/images/features/digital-menu.png",
        category: "Breads",
        isVeg: true
    },
    {
        id: "11",
        name: "Veg Biryani",
        description: "Aromatic basmati rice with vegetables",
        price: 220,
        image: "/images/features/digital-menu.png",
        category: "Rice & Biryani",
        isVeg: true
    },
    {
        id: "12",
        name: "Chicken Biryani",
        description: "Fragrant rice with tender chicken pieces",
        price: 280,
        image: "/images/features/digital-menu.png",
        category: "Rice & Biryani",
        isVeg: false
    },
    {
        id: "13",
        name: "Jeera Rice",
        description: "Basmati rice tempered with cumin",
        price: 150,
        image: "/images/features/digital-menu.png",
        category: "Rice & Biryani",
        isVeg: true
    },
    {
        id: "14",
        name: "Masala Chai",
        description: "Traditional Indian spiced tea",
        price: 40,
        image: "/images/features/digital-menu.png",
        category: "Beverages",
        isVeg: true
    },
    {
        id: "15",
        name: "Fresh Lime Soda",
        description: "Refreshing lime with soda",
        price: 60,
        image: "/images/features/digital-menu.png",
        category: "Beverages",
        isVeg: true
    },
    {
        id: "16",
        name: "Mango Lassi",
        description: "Sweet yogurt drink with mango",
        price: 80,
        image: "/images/features/digital-menu.png",
        category: "Beverages",
        isVeg: true
    }
];

export const categories = ["Starters", "Main Course", "Breads", "Rice & Biryani", "Beverages"];
