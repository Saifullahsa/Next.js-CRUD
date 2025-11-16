import { NextResponse } from "next/server";
import { UserSchema } from "@/validation/userSchema";
import { updateUser, deleteUser } from "@/db/queries";

export async function PUT(req: Request, { params }: any) {
  // Await params before accessing properties
  const resolvedParams = await params;
  console.log("PUT request received with params:", resolvedParams);
  const id = Number(resolvedParams.id);
  const body = await req.json();
  console.log("PUT request body:", body);

  const parsed = UserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0].message },
      { status: 400 }
    );
  }

  await updateUser(id, parsed.data);
  return NextResponse.json({ message: "Updated" });
}

export async function DELETE(_req: Request, { params }: any) {
  // Await params before accessing properties
  const resolvedParams = await params;
  console.log("DELETE request received with params:", resolvedParams);
  const id = Number(resolvedParams.id);
  await deleteUser(id);
  return NextResponse.json({ message: "Deleted" });
}