import { useState, FormEvent } from "react";
import { Teacher } from "../types";

interface Props {
  teacher?: Teacher;
  onSave: (t: Teacher) => void;
  onCancel: () => void;
}

const SUBJECTS = [
  "Mathematics",
  "Science",
  "English",
  "Social Studies",
  "Hindi",
  "Computer Science",
];

function TeacherForm({ teacher, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Teacher>(
    teacher ?? {
      id: "",
      name: "",
      employeeId: "",
      subject: "",
      qualification: "",
      contact: "",
    },
  );

  const update = (field: keyof Teacher, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSave({ ...form, id: form.id || crypto.randomUUID() });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Full name
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
          />
        </label>
        <label>
          Employee ID
          <input
            value={form.employeeId}
            onChange={(e) => update("employeeId", e.target.value)}
            required
          />
        </label>
        <label>
          Subject
          <select
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            required
          >
            <option value="">Select...</option>
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Qualification
          <input
            value={form.qualification}
            onChange={(e) => update("qualification", e.target.value)}
            required
          />
        </label>
        <label>
          Contact
          <input
            value={form.contact}
            onChange={(e) => update("contact", e.target.value)}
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

export default TeacherForm;
