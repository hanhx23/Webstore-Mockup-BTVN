import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://697788785b9c0aed1e86bfe2.mockapi.io/api/v1/phone";

const emptyForm = {
    id: null,
    name: "",
    price: "",
    screen: "",
    backCamera: "",
    frontCamera: "",
    img: "",
    desc: "",
    type: "",
};

const AdminPage = () => {
    const [phones, setPhones] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");

    useEffect(() => {
        fetchPhones();
    }, []);

    const fetchPhones = async () => {
        const res = await axios.get(API_URL);
        setPhones(res.data);
    };

    const handleSubmit = async () => {
        if (!form.name || !form.price) {
            alert("Tên sản phẩm và giá bán là bắt buộc!");
            return;
        }

        if (form.id) {
            await axios.put(`${API_URL}/${form.id}`, form);
        } else {
            await axios.post(API_URL, form);
        }

        fetchPhones();
        setForm(emptyForm);
        setShowForm(false);
    };

    const handleDelete = (id) => {
        setPhones((prev) => prev.filter((p) => p.id !== id));
    };


    const filteredPhones = phones
        .filter((p) =>
            p.name?.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) =>
            sortOrder === "asc" ? a.price - b.price : b.price - a.price
        );

    return (
        <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-center bg-indigo-600 text-white px-6 py-4 rounded-t-lg">
                <h1 className="text-xl font-semibold">Phone Management</h1>
                <button
                    onClick={() => {
                        setForm(emptyForm);
                        setShowForm(true);
                    }}
                    className="cursor-pointer bg-teal-600 px-4 py-2 rounded flex items-center gap-2"
                >
                    ➕ Add Phone
                </button>
            </div>

            {/* Search + Sort */}
            <div className="flex justify-between items-center border px-4 py-3">
                <input
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border px-3 py-2 w-64"
                />
                <button
                    onClick={() =>
                        setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    }
                    className="border px-4 py-2"
                >
                    Sort by price {sortOrder === "asc" ? "↑" : "↓"}
                </button>
            </div>

            {/* Table */}
            <table className="w-full border">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="border p-2">#</th>
                        <th className="border p-2">Name</th>
                        <th className="border p-2">Price</th>
                        <th className="border p-2">Screen</th>
                        <th className="border p-2">Back Camera</th>
                        <th className="border p-2">Font Camera</th>
                        <th className="border p-2">Photo</th>
                        <th className="border p-2">Description</th>
                        <th className="border p-2">Type</th>
                        <th className="border p-2">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredPhones.map((p, index) => (
                        <tr key={p.id}>
                            <td className="border p-2 text-center">{index + 1}</td>
                            <td className="border p-2">{p.name}</td>
                            <td className="border p-2">{p.price} VND</td>
                            <td className="border p-2">{p.screen}</td>
                            <td className="border p-2">{p.backCamera}</td>
                            <td className="border p-2">{p.frontCamera}</td>
                            <td className="border p-2">
                                <img src={p.img} className="w-16 h-16 object-cover mx-auto" />
                            </td>
                            <td className="border p-2">{p.desc}</td>
                            <td className="border p-2">{p.type}</td>
                            <td className="border p-2 space-x-2 text-center">
                                <button
                                    onClick={() => {
                                        setForm(p);
                                        setShowForm(true);
                                    }}
                                    className="cursor-pointer px-3 py-1 bg-blue-500 text-white rounded"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(p.id)}
                                    className="cursor-pointer px-3 py-1 bg-red-500 text-white rounded"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Modal Form */}
            {showForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white w-125 p-6 rounded space-y-3">
                        <h2 className="text-lg font-semibold">
                            {form.id ? "Update Phone" : "Add Phone"}
                        </h2>

                        {[
                            ["name", "Name"],
                            ["price", "Price"],
                            ["screen", "Screen"],
                            ["backCamera", "Back Camera"],
                            ["frontCamera", "Front Camera"],
                            ["img", "Image URL"],
                            ["desc", "Description"],
                            ["type", "Type"],
                        ].map(([key, label]) => (
                            <input
                                key={key}
                                placeholder={label}
                                value={form[key]}
                                onChange={(e) =>
                                    setForm({ ...form, [key]: e.target.value })
                                }
                                className="border p-2 w-full"
                            />
                        ))}

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 border"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="px-4 py-2 bg-green-600 text-white"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPage;
