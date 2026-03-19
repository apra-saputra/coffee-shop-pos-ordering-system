import "dotenv/config";
import { PrismaClient } from "@/generated/prisma/client";
// import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaLibSql } from "@prisma/adapter-libsql";

// const connectionString = `${process.env.DATABASE_URL}`;

// const adapter = new PrismaBetterSqlite3({ url: connectionString });

const adapterOnline = new PrismaLibSql({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const prisma = new PrismaClient({ adapter: adapterOnline });

async function main() {
  // Check if we already have categories to prevent duplicate seeding
  const existingCategories = await prisma.category.count();
  if (existingCategories > 0) {
    console.log("Database already seeded.");
    return;
  }

  console.log("Seeding database...");

  // Create Categories
  const hotCoffees = await prisma.category.create({
    data: { name: "Hot Coffees" },
  });
  const coldCoffees = await prisma.category.create({
    data: { name: "Cold Coffees" },
  });
  const pastries = await prisma.category.create({
    data: { name: "Pastries" },
  });

  // Create Products
  await prisma.product.createMany({
    data: [
      {
        name: "Espresso",
        description: "Strong and bold coffee shot.",
        price: 2.5,
        imageUrl:
          "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400",
        categoryId: hotCoffees.id,
      },
      {
        name: "Latte",
        description: "Espresso with steamed milk and a light layer of foam.",
        price: 4.5,
        imageUrl:
          "https://images.unsplash.com/photo-1570968915860-54d5c3ea8faa?auto=format&fit=crop&q=80&w=400",
        categoryId: hotCoffees.id,
      },
      {
        name: "Iced Americano",
        description: "Espresso poured over water and ice.",
        price: 3.5,
        imageUrl:
          "https://images.unsplash.com/photo-1517701550927-30cf0baabcfa?auto=format&fit=crop&q=80&w=400",
        categoryId: coldCoffees.id,
      },
      {
        name: "Iced Caramel Macchiato",
        description:
          "Espresso combined with vanilla-flavored syrup, milk and ice, topped with caramel drizzle.",
        price: 5.5,
        imageUrl:
          "https://images.unsplash.com/photo-1461023058943-0708e5bd3720?auto=format&fit=crop&q=80&w=400",
        categoryId: coldCoffees.id,
      },
      {
        name: "Croissant",
        description: "Flaky, buttery pastry perfect for morning.",
        price: 3.0,
        imageUrl:
          "https://images.unsplash.com/photo-1555507036-ab1e4006aa07?auto=format&fit=crop&q=80&w=400",
        categoryId: pastries.id,
      },
      {
        name: "Chocolate Chip Muffin",
        description: "Moist muffin loaded with chocolate chips.",
        price: 3.5,
        imageUrl:
          "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&q=80&w=400",
        categoryId: pastries.id,
      },
    ],
  });

  console.log("Database seeded successfully!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
