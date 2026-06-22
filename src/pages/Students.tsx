import { useState, useMemo, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../store/studentSlice";
import Modal from "../components/Modal";
import StudentForm from "../components/StudentForm";
import Pagination from "../components/Pagination";
import { Student, SortDir } from "../types";

const PAGE_SIZE = 5;
const CLASSES = ["6", "7", "8", "9", "10"];

export default function Students() {
  const students = useAppSelector((s) => s.students);
  const dispatch = useAppDispatch();

  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [sortKey, setSortKey] = useState<keyof Student>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(0);

  const [editing, setEditing] = useState<Student | null | undefined>(undefined);
  const [viewing, setViewing] = useState<Student | null>(null);

  useEffect(() => {
    setPage(0);
  }, [query, classFilter]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return students
      .filter((s) => !classFilter || s.className === classFilter)
      .filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.admissionNumber.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        const cmp = a[sortKey].localeCompare(b[sortKey]);
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [students, query, classFilter, sortKey, sortDir]);

  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  function toggleSort(key: keyof Student) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const getSortArrow = (key: keyof Student) =>
    key === sortKey ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  function handleSave(student: Student) {
    if (editing) {
      dispatch(updateStudent(student));
    } else {
      dispatch(addStudent(student));
    }
    setEditing(undefined);
  }

  function handleDelete(s: Student) {
    if (window.confirm(`Delete ${s.name}?`)) {
      dispatch(deleteStudent(s.id));
    }
  }

  return (
    <div>
      <div className="page-heading">
        <button className="button primary" onClick={() => setEditing(null)}>
          + Add student
        </button>
      </div>

      <div className="panel table-panel">
        <div className="table-tools">
          <input
            type="search"
            placeholder="Search by name or admission no."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
          >
            <option value="">All classes</option>
            {CLASSES.map((c) => (
              <option key={c} value={c}>
                Class {c}
              </option>
            ))}
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>
                  <button onClick={() => toggleSort("name")}>
                    Name{getSortArrow("name")}
                  </button>
                </th>
                <th>
                  <button onClick={() => toggleSort("admissionNumber")}>
                    Adm. No.{getSortArrow("admissionNumber")}
                  </button>
                </th>
                <th>
                  <button onClick={() => toggleSort("className")}>
                    Class{getSortArrow("className")}
                  </button>
                </th>
                <th>Section</th>
                <th>DOB</th>
                <th>Contact</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <tr key={s.id}>
                  <td className="record-name">{s.name}</td>
                  <td>{s.admissionNumber}</td>
                  <td>{s.className}</td>
                  <td>{s.section}</td>
                  <td>
                    {new Date(`${s.dateOfBirth}T00:00:00`).toLocaleDateString(
                      "en-IN",
                    )}
                  </td>
                  <td>{s.contact}</td>
                  <td>
                    <div className="row-actions">
                      <button onClick={() => setViewing(s)}>View</button>
                      <button onClick={() => setEditing(s)}>Edit</button>
                      <button
                        className="danger"
                        onClick={() => handleDelete(s)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visible.length === 0 && (
            <p className="empty-state">No students found.</p>
          )}
        </div>

        <div className="table-footer">
          <Pagination
            pageCount={pageCount}
            currentPage={page}
            onPageChange={setPage}
          />
        </div>
      </div>

      {/* add / edit modal */}
      {editing !== undefined && (
        <Modal
          title={editing ? "Edit student" : "Add student"}
          onClose={() => setEditing(undefined)}
        >
          <StudentForm
            student={editing ?? undefined}
            onSave={handleSave}
            onCancel={() => setEditing(undefined)}
          />
        </Modal>
      )}

      {/* view details modal */}
      {viewing && (
        <Modal title="Student details" onClose={() => setViewing(null)}>
          <div className="details">
            <p>
              <span>Name</span>
              {viewing.name}
            </p>
            <p>
              <span>Admission no.</span>
              {viewing.admissionNumber}
            </p>
            <p>
              <span>Class / Section</span>
              {viewing.className} – {viewing.section}
            </p>
            <p>
              <span>Date of birth</span>
              {viewing.dateOfBirth}
            </p>
            <p>
              <span>Contact</span>
              {viewing.contact}
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}
