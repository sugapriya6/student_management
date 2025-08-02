import React, { useState, useEffect } from 'react';

export default function StudentForm({ onAdd, onUpdate, editing }) {
  const [form, setForm] = useState({ name: '', class: '', marks: '', phone: '' });

  useEffect(() => {
    if (editing) setForm(editing);
    else setForm({ name: '', class: '', marks: '', phone: '' });
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.class || !form.marks || !form.phone) return alert("All fields required!");
    editing ? onUpdate(form) : onAdd(form);
    setForm({ name: '', class: '', marks: '', phone: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder="Name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input type="text" placeholder="Class" value={form.class}
        onChange={(e) => setForm({ ...form, class: e.target.value })} />
      <input type="number" placeholder="Marks" value={form.marks}
        onChange={(e) => setForm({ ...form, marks: e.target.value })} />
      <input type="text" placeholder="Phone" value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <br />
      <button type="submit">{editing ? "Update" : "Add Student"}</button>
    </form>
  );
}
