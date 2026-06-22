// Student record shape
export interface Student {
  id: string
  name: string
  admissionNumber: string
  className: string
  section: string
  dateOfBirth: string
  contact: string
}

export interface Teacher {
  id: string
  name: string
  employeeId: string
  subject: string
  qualification: string
  contact: string
}

// used for column sorting
export type SortDir = 'asc' | 'desc'
