import { useState, useMemo, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  addTeacher,
  updateTeacher,
  deleteTeacher,
} from "../store/teacherSlice";
import Modal from "../components/Modal";
import TeacherForm from "../components/TeacherForm";
import Pagination from "../components/Pagination";
import { Teacher, SortDir } from "../types";

const PER_PAGE = 5;

export default function Teachers() {
  const teachers = useAppSelector((state) => state.teachers);
  const dispatch = useAppDispatch();

  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("");
  const [sortKey, setSortKey] = useState<keyof Teacher>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<Teacher | null | undefined>(undefined);
  const [viewing, setViewing] = useState<Teacher | null>(null);

  useEffect(() => {
    setPage(0);
  }, [search, subject]);

  // build unique subject list from current data
  const subjectOptions = [...new Set(teachers.map((t) => t.subject))].sort();

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return teachers
      .filter((t) => !subject || t.subject === subject)
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.employeeId.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        const cmp = a[sortKey].localeCompare(b[sortKey]);
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [teachers, search, subject, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const pageItems = filtered.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  function handleSort(key: keyof Teacher) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const arrow = (key: keyof Teacher) =>
    sortKey === key ? (sortDir === "asc" ? " ↑" : " ↓") : "";

  function save(t: Teacher) {
    dispatch(editing ? updateTeacher(t) : addTeacher(t));
    setEditing(undefined);
  }

  function remove(t: Teacher) {
    if (window.confirm(`Remove ${t.name} from records?`)) {
      dispatch(deleteTeacher(t.id));
    }
  }

  return (
    <div>
      <div className="page-heading">
        <button className="button primary" onClick={() => setEditing(null)}>
          + Add teacher
        </button>
      </div>

      <div className="panel table-panel">
        <div className="table-tools">
          <input
            type="search"
            placeholder="Search name or employee ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">All subjects</option>
            {subjectOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>
                  <button onClick={() => handleSort("name")}>
                    Name{arrow("name")}
                  </button>
                </th>
                <th>
                  <button onClick={() => handleSort("employeeId")}>
                    Emp. ID{arrow("employeeId")}
                  </button>
                </th>
                <th>
                  <button onClick={() => handleSort("subject")}>
                    Subject{arrow("subject")}
                  </button>
                </th>
                <th>Qualification</th>
                <th>Contact</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((t) => (
                <tr key={t.id}>
                  <td className="record-name">{t.name}</td>
                  <td>{t.employeeId}</td>
                  <td>{t.subject}</td>
                  <td>{t.qualification}</td>
                  <td>{t.contact}</td>
                  <td>
                    <div className="row-actions">
                      <button onClick={() => setViewing(t)}>View</button>
                      <button onClick={() => setEditing(t)}>Edit</button>
                      <button className="danger" onClick={() => remove(t)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {pageItems.length === 0 && <p className="empty-state">No results.</p>}
        </div>

        <div className="table-footer">
          <Pagination
            pageCount={totalPages}
            currentPage={page}
            onPageChange={setPage}
          />
        </div>
      </div>

      {editing !== undefined && (
        <Modal
          title={editing ? "Edit teacher" : "Add teacher"}
          onClose={() => setEditing(undefined)}
        >
          <TeacherForm
            teacher={editing ?? undefined}
            onSave={save}
            onCancel={() => setEditing(undefined)}
          />
        </Modal>
      )}

      {viewing && (
        <Modal title={viewing.name} onClose={() => setViewing(null)}>
          <div className="details">
            <p>
              <span>Employee ID</span>
              {viewing.employeeId}
            </p>
            <p>
              <span>Subject</span>
              {viewing.subject}
            </p>
            <p>
              <span>Qualification</span>
              {viewing.qualification}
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
