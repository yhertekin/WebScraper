"use server";

import { prisma } from "@/lib/prisma";
import { getCreditsPack, PackId } from "@/types/billing";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function PurchaseCredits(packId: PackId) {
  const { userId } = auth();
  if (!userId) {
    throw new Error("Unauthenticated");
  }

  const selectedPack = getCreditsPack(packId);
  if (!selectedPack) {
    throw new Error("Invalid pack");
  }

  await prisma.userBalance.upsert({
    where: {
      userId,
    },
    create: {
      userId,
      credits: selectedPack.credits,
    },
    update: {
      credits: {
        increment: selectedPack.credits,
      },
    },
  });

  await prisma.userPurchase.create({
    data: {
      userId,
      name: selectedPack.name,
      credits: selectedPack.credits,
      price: selectedPack.price,
      currency: "usd",
    },
  });

  revalidatePath("/billing");
}
