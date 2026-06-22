import { useState, FormEvent } from "react";
import { Student } from "../types";

interface Props {
  student?: Student;
  onSave: (s: Student) => void;
  onCancel: () => void;
}

const CLASSES = ["6", "7", "8", "9", "10"];
const SECTIONS = ["A", "B", "C"];

const blank: Student = {
  id: "",
  name: "",
  admissionNumber: "",
  className: "",
  section: "",
  dateOfBirth: "",
  contact: "",
};

function StudentForm({ student, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Student>(student ?? blank);

  const updateField = (field: keyof Student, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSave({
      ...form,
      id: form.id || crypto.randomUUID(),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Full name
          <input
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            required
          />
        </label>
        <label>
          Admission number
          <input
            value={form.admissionNumber}
            onChange={(e) => updateField("admissionNumber", e.target.value)}
            required
          />
        </label>
        <label>
          Class
          <select
            value={form.className}
            onChange={(e) => updateField("className", e.target.value)}
            required
          >
            <option value="">Select class</option>
            {CLASSES.map((c) => (
              <option key={c} value={c}>
                Class {c}
              </option>
            ))}
          </select>
        </label>
        <label>
          Section
          <select
            value={form.section}
            onChange={(e) => updateField("section", e.target.value)}
            required
          >
            <option value="">Select section</option>
            {SECTIONS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Date of birth
          <input
            type="date"
            value={form.dateOfBirth}
            onChange={(e) => updateField("dateOfBirth", e.target.value)}
            required
          />
        </label>
        <label>
          Contact number
          <input
            value={form.contact}
            onChange={(e) => updateField("contact", e.target.value)}
            pattern="[0-9]{10}"
            title="10 digit number"
            required
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="button" className="button secondary" onClick={onCancel}>
          Cancel
        </button>
        <button className="button primary">Save</button>
      </div>
    </form>
  );
}

export default StudentForm;
