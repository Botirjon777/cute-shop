import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

// Load environment variables
dotenv.config({ path: ".env.local" });

// Import models
import User from "../src/lib/models/User";
import Product from "../src/lib/models/Product";
import Order from "../src/lib/models/Order";

const MONGODB_URI =
  "mongodb+srv://shokirovbotirjon2003_db_user:hMe9urrWKM3eecCb@cluster0.pfbwi7k.mongodb.net/?appName=Cluster0";

// Test Users Data
const users = [
  {
    email: "admin@cuteshop.com",
    name: "Admin User",
    password: "admin123",
    role: "admin",
  },
  {
    email: "sarah@example.com",
    name: "Sarah Johnson",
    password: "password123",
    role: "user",
  },
  {
    email: "emily@example.com",
    name: "Emily Davis",
    password: "password123",
    role: "user",
  },
  {
    email: "jessica@example.com",
    name: "Jessica Wilson",
    password: "password123",
    role: "user",
  },
];

// Test Products Data
const products = [
  {
    name: "Cute Pink Summer Dress",
    description:
      "Adorable pink summer dress perfect for warm days. Features a flowy design with cute bow details.",
    price: 39.99,
    category: "Dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Pink", "White", "Lavender"],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500",
    ],
    stock: 50,
    featured: true,
  },
  {
    name: "Floral Princess Dress",
    description:
      "Beautiful floral print dress that makes every little girl feel like a princess!",
    price: 44.99,
    category: "Dresses",
    sizes: ["2T", "3T", "4T", "5T", "6T"],
    colors: ["Pink Floral", "Purple Floral", "Blue Floral"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500",
    ],
    stock: 35,
    featured: true,
  },
  {
    name: "Pastel Rainbow T-Shirt",
    description:
      "Soft cotton t-shirt with adorable pastel rainbow design. Perfect for everyday wear!",
    price: 19.99,
    category: "Tops",
    sizes: ["XS", "S", "M", "L"],
    colors: ["White", "Pink", "Mint"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    ],
    stock: 75,
    featured: false,
  },
  {
    name: "Unicorn Graphic Tee",
    description:
      "Magical unicorn graphic tee that sparkles with cuteness! Made from soft, breathable fabric.",
    price: 22.99,
    category: "Tops",
    sizes: ["2T", "3T", "4T", "5T", "6T", "7T"],
    colors: ["Pink", "Purple", "White"],
    images: [
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500",
    ],
    stock: 60,
    featured: true,
  },
  {
    name: "Denim Skirt with Embroidery",
    description:
      "Classic denim skirt with cute floral embroidery details. A wardrobe essential!",
    price: 29.99,
    category: "Bottoms",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Light Denim", "Dark Denim"],
    images: [
      "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500",
    ],
    stock: 40,
    featured: false,
  },
  {
    name: "Pastel Leggings Set",
    description:
      "Comfortable pastel leggings in soft, stretchy fabric. Perfect for playtime!",
    price: 24.99,
    category: "Bottoms",
    sizes: ["2T", "3T", "4T", "5T", "6T"],
    colors: ["Pink", "Lavender", "Mint", "Peach"],
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500",
    ],
    stock: 80,
    featured: false,
  },
  {
    name: "Butterfly Tulle Dress",
    description:
      "Magical tulle dress with butterfly appliques. Perfect for special occasions!",
    price: 54.99,
    category: "Dresses",
    sizes: ["2T", "3T", "4T", "5T", "6T", "7T"],
    colors: ["Pink", "Purple", "White"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
    ],
    stock: 25,
    featured: true,
  },
  {
    name: "Cozy Knit Cardigan",
    description:
      "Soft and cozy knit cardigan perfect for layering. Features cute button details.",
    price: 34.99,
    category: "Tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Pink", "Cream", "Lavender", "Mint"],
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500",
    ],
    stock: 45,
    featured: false,
  },
  {
    name: "Polka Dot Romper",
    description:
      "Adorable polka dot romper for the cutest summer days. Easy to wear and super comfy!",
    price: 32.99,
    category: "Dresses",
    sizes: ["2T", "3T", "4T", "5T"],
    colors: ["Pink Dots", "Blue Dots", "Yellow Dots"],
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500",
    ],
    stock: 38,
    featured: true,
  },
  {
    name: "Heart Print Pajama Set",
    description:
      "Sweet dreams in this adorable heart print pajama set. Soft and comfortable for bedtime!",
    price: 27.99,
    category: "Sleepwear",
    sizes: ["2T", "3T", "4T", "5T", "6T", "7T"],
    colors: ["Pink Hearts", "Purple Hearts", "White Hearts"],
    images: [
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500",
    ],
    stock: 55,
    featured: false,
  },
];

async function seedDatabase() {
  try {
    console.log("🌸 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB!");

    // Clear existing data
    console.log("\n🧹 Clearing existing data...");
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    console.log("✅ Database cleared!");

    // Create users
    console.log("\n👥 Creating users...");
    const createdUsers = [];
    for (const userData of users) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = await User.create({
        ...userData,
        password: hashedPassword,
      });
      createdUsers.push(user);
      console.log(
        `   ✓ Created ${userData.role}: ${userData.email} (password: ${userData.password})`
      );
    }

    // Create products
    console.log("\n🛍️  Creating products...");
    const createdProducts = [];
    for (const productData of products) {
      const product = await Product.create(productData);
      createdProducts.push(product);
      console.log(
        `   ✓ Created product: ${productData.name} ($${productData.price})`
      );
    }

    // Create sample orders
    console.log("\n📦 Creating sample orders...");
    const regularUsers = createdUsers.filter((u) => u.role === "user");

    // Order 1: Sarah's order
    const order1 = await Order.create({
      userId: regularUsers[0]._id,
      items: [
        {
          productId: createdProducts[0]._id,
          name: createdProducts[0].name,
          price: createdProducts[0].price,
          quantity: 2,
          size: "M",
          color: "Pink",
          image: createdProducts[0].images[0],
        },
        {
          productId: createdProducts[3]._id,
          name: createdProducts[3].name,
          price: createdProducts[3].price,
          quantity: 1,
          size: "4T",
          color: "Purple",
          image: createdProducts[3].images[0],
        },
      ],
      total: createdProducts[0].price * 2 + createdProducts[3].price,
      status: "delivered",
      shippingAddress: {
        fullName: "Sarah Johnson",
        address: "123 Cute Street",
        city: "Pastel City",
        postalCode: "12345",
        phone: "555-0101",
      },
    });
    console.log(
      `   ✓ Created order for ${regularUsers[0].name} - Status: delivered`
    );

    // Order 2: Emily's order
    const order2 = await Order.create({
      userId: regularUsers[1]._id,
      items: [
        {
          productId: createdProducts[6]._id,
          name: createdProducts[6].name,
          price: createdProducts[6].price,
          quantity: 1,
          size: "5T",
          color: "Pink",
          image: createdProducts[6].images[0],
        },
        {
          productId: createdProducts[8]._id,
          name: createdProducts[8].name,
          price: createdProducts[8].price,
          quantity: 2,
          size: "4T",
          color: "Pink Dots",
          image: createdProducts[8].images[0],
        },
      ],
      total: createdProducts[6].price + createdProducts[8].price * 2,
      status: "processing",
      shippingAddress: {
        fullName: "Emily Davis",
        address: "456 Rainbow Avenue",
        city: "Sparkle Town",
        postalCode: "67890",
        phone: "555-0102",
      },
    });
    console.log(
      `   ✓ Created order for ${regularUsers[1].name} - Status: processing`
    );

    // Order 3: Jessica's order
    const order3 = await Order.create({
      userId: regularUsers[2]._id,
      items: [
        {
          productId: createdProducts[1]._id,
          name: createdProducts[1].name,
          price: createdProducts[1].price,
          quantity: 1,
          size: "3T",
          color: "Pink Floral",
          image: createdProducts[1].images[0],
        },
      ],
      total: createdProducts[1].price,
      status: "pending",
      shippingAddress: {
        fullName: "Jessica Wilson",
        address: "789 Butterfly Lane",
        city: "Dreamville",
        postalCode: "11223",
        phone: "555-0103",
      },
    });
    console.log(
      `   ✓ Created order for ${regularUsers[2].name} - Status: pending`
    );

    // Summary
    console.log("\n✨ Database seeded successfully! ✨\n");
    console.log("📊 Summary:");
    console.log(`   👥 Users created: ${createdUsers.length}`);
    console.log(`   🛍️  Products created: ${createdProducts.length}`);
    console.log(`   📦 Orders created: 3`);
    console.log("\n🔐 Login Credentials:");
    console.log("   Admin:");
    console.log("     Email: admin@cuteshop.com");
    console.log("     Password: admin123");
    console.log("\n   Regular Users:");
    console.log("     Email: sarah@example.com | Password: password123");
    console.log("     Email: emily@example.com | Password: password123");
    console.log("     Email: jessica@example.com | Password: password123");
    console.log("\n🎀 Happy shopping! 🎀\n");

    await mongoose.connection.close();
    console.log("✅ Database connection closed.");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Run the seed function
seedDatabase();
