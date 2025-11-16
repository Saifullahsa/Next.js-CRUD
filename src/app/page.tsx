"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  async function loadUsers() {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(Array.isArray(data) ? data : []);
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    setError("");

    let res;

    if (editId) {
      res = await fetch(`/api/users/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    const data = await res.json();
    if (!res.ok) {
      setError(data.error);
      return;
    }

    setForm({ name: "", email: "" });
    setEditId(null);
    setShowModal(false);
    loadUsers();
  }

  function startEdit(u: User) {
    setEditId(u.id);
    setForm({ name: u.name, email: u.email });
    setShowModal(true);
  }

  async function handleDelete(id: number) {
    if (!confirm("Are you sure to delete?")) return;

    await fetch(`/api/users/${id}`, { method: "DELETE" });
    loadUsers();
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl p-8">

        {/* HEADER */}
        <h1 className="text-3xl font-bold mb-6 text-center text-black">
          User Management
        </h1>

        {/* ADD BUTTON */}
        <div className="text-right mb-5">
          <button
            onClick={() => {
              setEditId(null);
              setForm({ name: "", email: "" });
              setShowModal(true);
            }}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700"
          >
             Add User
          </button>
        </div>

        {/* USER TABLE */}
        <table className="w-full border-collapse shadow-md">
          <thead className="bg-blue-600 text-white">
            <tr>
               <th className="p-3 border"><img
                    src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                    className="w-10 h-10 rounded-full mx-auto"
                  /></th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-6 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}

            {users.map((u) => (
              <tr
                key={u.id}
                className="hover:bg-gray-50 transition border"
              >
                <td className="p-3 text-center">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                    className="w-10 h-10 rounded-full mx-auto"
                  />
                </td>

                <td className="p-3 text-black">{u.name}</td>
                <td className="p-3 text-black">{u.email}</td>

                <td className="p-3 flex gap-3 justify-center">
                  <button
                    onClick={() => startEdit(u)}
                    className="bg-yellow-400 px-3 py-1 text-white rounded-lg hover:bg-yellow-500"
                  >
                     Edit
                  </button>

                  <button
                    onClick={() => handleDelete(u.id)}
                    className="bg-red-500 px-3 py-1 text-white rounded-lg hover:bg-red-600"
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT / ADD MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white w-[450px] p-6 rounded-xl shadow-xl relative">

            <h2 className="text-xl font-bold mb-4 text-center text-black">
              {editId ? "Edit User" : "Add User"}
            </h2>

            <div className="flex justify-center mb-4">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
                className="w-20 h-20 rounded-full border-4 border-blue-500"
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                className="w-full border p-3 rounded-lg text-black"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <input
                className="w-full border p-3 rounded-lg text-black"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />

              {error && (
                <p className="text-red-600 text-center">{error}</p>
              )}

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                {editId ? "Update" : "Submit"}
              </button>
            </form>

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-xl text-red-500"
            >
              ✖
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
