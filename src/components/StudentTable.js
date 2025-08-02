import React from 'react';

export default function StudentTable({ students, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Class</th>
          <th>Marks</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.class}</td>
            <td>{s.marks}</td>
            <td>{s.phone}</td>
            <td>
              <button className="edit" onClick={() => onEdit(s)}>Edit</button>
              <button className="delete" onClick={() => onDelete(s.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
