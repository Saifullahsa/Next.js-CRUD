import { NextResponse } from "next/server";
import { UserSchema } from "@/validation/userSchema";
import { createUser, getUsers } from "@/db/queries";

export async function GET() {
  const users = await getUsers();
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const parsed = UserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message
 },
        { status: 400 }
      );
    }

    await createUser(parsed.data);
    return NextResponse.json({ message: "User created" });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
