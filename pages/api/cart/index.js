import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { prisma } from "../../../lib/prisma";
import { z } from "zod";

const addSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().positive(),
});

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);

  if (!session || !session.user?.email) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { cart: true },
  });

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  let cart = user.cart;

  if (!cart) {
    cart = await prisma.cart.create({
      data: { userId: user.id },
    });
  }

  if (req.method === "GET") {
    const fullCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    return res.status(200).json(fullCart);
  }

  if (req.method === "POST") {
    const parsed = addSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.message });
    }

    const { productId, quantity } = parsed.data;

    await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
      update: {
        quantity: { increment: quantity },
      },
      create: {
        cartId: cart.id,
        productId,
        quantity,
      },
    });

    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    return res.status(200).json(updatedCart);
  }

  if (req.method === "DELETE") {
    const parsed = z
      .object({ productId: z.string() })
      .safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.message });
    }

    await prisma.cartItem.deleteMany({
      where: {
        cartId: cart.id,
        productId: parsed.data.productId,
      },
    });

    const updatedCart = await prisma.cart.findUnique({
      where: { id: cart.id },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    return res.status(200).json(updatedCart);
  }

  return res.status(405).end();
}
