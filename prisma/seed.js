import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create the test user required by submission.json
  await prisma.user.upsert({
    where: { email: "test.user@example.com" },
    update: {},
    create: {
      email: "test.user@example.com",
      name: "Test User",
    },
  });

  // Create your products
  await prisma.product.createMany({
    data: [
      {
        name: "Phone",
        description: "Smartphone",
        price: 9999,
        imageUrl: "/phone.jpg"
      },
    {
      name: "Laptop",
      description: "Gaming Laptop",
      price: 55000,
      imageUrl: "/laptop.jpg"
    },
    {
      name: "Headphones",
      description: "Noise Cancelling",
      price: 2999,
      imageUrl: "/headphones.jfif"
    },
    { name: "Tablet", 
      description: "Android tablet", 
      price: 15000,
       imageUrl: "/tablet.webp" }
    ]
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());