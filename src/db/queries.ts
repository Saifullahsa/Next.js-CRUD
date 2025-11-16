import { getPool } from "./pool";
import { UserInput } from "@/validation/userSchema";

export async function getUsers() {
  const pool = await getPool();
  const result = await pool.request().query("SELECT * FROM users ORDER BY id DESC");
  return result.recordset;
}

export async function createUser(data: UserInput) {
  const pool = await getPool();
  await pool
    .request()
    .input("name", data.name)
    .input("email", data.email)
    .query("INSERT INTO users (name, email) VALUES (@name, @email)");

  return { message: "User created" };
}

export async function updateUser(id: number, data: UserInput) {
  const pool = await getPool();
  await pool
    .request()
    .input("id", id)
    .input("name", data.name)
    .input("email", data.email)
    .query("UPDATE users SET name=@name, email=@email WHERE id=@id");

  return { message: "User updated" };
}

export async function deleteUser(id: number) {
  const pool = await getPool();
  await pool.request().input("id", id).query("DELETE FROM users WHERE id=@id");
  return { message: "User deleted" };
}
