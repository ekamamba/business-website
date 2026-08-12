import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";



const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = registerSchema.parse(body);

    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email is already registered." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);
    
    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword, // We'll hash this in the next lesson.
      },
    });

    return NextResponse.json(
  {
    success: true,
    message: "Account created successfully.",
  },
  { status: 201 }
);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
  {
    errors: Object.fromEntries(
      Object.entries(error.format()).map(([key, value]) => [
        key,
        Array.isArray(value) ? value : value?._errors ?? [],
      ])
    ),
  },
  { status: 400 }
);
    }

    console.error(error);

    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}