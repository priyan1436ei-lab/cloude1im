// Seed data for the Local Storage simulated database of the Hospital Management System

export const initialDepartments = [
  { id: 'dept-1', name: 'Cardiology', description: 'Diagnosis and treatment of heart disorders.', headName: 'Dr. Sarah Connor' },
  { id: 'dept-2', name: 'Pediatrics', description: 'Medical care for infants, children, and adolescents.', headName: 'Dr. Robert Chen' },
  { id: 'dept-3', name: 'Neurology', description: 'Treatment of brain, spinal cord, and nerve diseases.', headName: 'Dr. Gregory House' },
  { id: 'dept-4', name: 'Orthopedics', description: 'Focuses on muscles, bones, and joints.', headName: 'Dr. John Watson' },
  { id: 'dept-5', name: 'General Medicine', description: 'Primary care and general medical consultations.', headName: 'Dr. Allison Cameron' }
];

export const initialDoctors = [
  { id: 'doc-1', userId: 'user-doc-1', name: 'Dr. Sarah Connor', email: 'doctor1@hospital.com', specialization: 'Cardiologist', departmentId: 'dept-1', phone: '+1 (555) 123-4567', availability: true, schedule: ['Monday', 'Wednesday', 'Friday'] },
  { id: 'doc-2', userId: 'user-doc-2', name: 'Dr. Robert Chen', email: 'doctor2@hospital.com', specialization: 'Pediatrician', departmentId: 'dept-2', phone: '+1 (555) 234-5678', availability: true, schedule: ['Tuesday', 'Thursday'] },
  { id: 'doc-3', userId: 'user-doc-3', name: 'Dr. Gregory House', email: 'doctor3@hospital.com', specialization: 'Neurologist', departmentId: 'dept-3', phone: '+1 (555) 345-6789', availability: false, schedule: ['Monday', 'Tuesday', 'Wednesday'] },
  { id: 'doc-4', userId: 'user-doc-4', name: 'Dr. John Watson', email: 'doctor4@hospital.com', specialization: 'Orthopedic Surgeon', departmentId: 'dept-4', phone: '+1 (555) 456-7890', availability: true, schedule: ['Thursday', 'Friday'] },
  { id: 'doc-5', userId: 'user-doc-5', name: 'Dr. Allison Cameron', email: 'doctor5@hospital.com', specialization: 'General Physician', departmentId: 'dept-5', phone: '+1 (555) 567-8901', availability: true, schedule: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] }
];

export const initialPatients = [
  { id: 'pat-1', userId: 'user-pat-1', name: 'Alice Smith', email: 'patient1@hospital.com', phone: '+1 (555) 987-6543', dob: '1990-05-15', gender: 'Female', bloodGroup: 'O+', address: '123 Pine St, Seattle, WA', emergencyContact: 'Bob Smith (+1 (555) 987-6500)' },
  { id: 'pat-2', userId: 'user-pat-2', name: 'John Doe', email: 'patient2@hospital.com', phone: '+1 (555) 876-5432', dob: '1985-08-22', gender: 'Male', bloodGroup: 'A-', address: '456 Oak Ave, Portland, OR', emergencyContact: 'Jane Doe (+1 (555) 876-5400)' },
  { id: 'pat-3', userId: 'user-pat-3', name: 'David Johnson', email: 'patient3@hospital.com', phone: '+1 (555) 765-4321', dob: '1972-11-03', gender: 'Male', bloodGroup: 'B+', address: '789 Maple Rd, Austin, TX', emergencyContact: 'Mary Johnson (+1 (555) 765-4300)' }
];

export const initialStaff = [
  { id: 'staff-1', userId: 'user-recep-1', name: 'Rachel Green', email: 'reception@hospital.com', role: 'reception', phone: '+1 (555) 111-2222', status: 'Active' },
  { id: 'staff-2', userId: 'user-pharm-1', name: 'Ross Geller', email: 'pharmacy@hospital.com', role: 'pharmacy', phone: '+1 (555) 222-3333', status: 'Active' },
  { id: 'staff-3', userId: 'user-lab-1', name: 'Monica Geller', email: 'laboratory@hospital.com', role: 'laboratory', phone: '+1 (555) 333-4444', status: 'Active' },
  { id: 'staff-4', userId: 'user-bill-1', name: 'Chandler Bing', email: 'billing@hospital.com', role: 'billing', phone: '+1 (555) 444-5555', status: 'Active' }
];

export const initialAppointments = [
  { id: 'appt-1', patientId: 'pat-1', patientName: 'Alice Smith', doctorId: 'doc-1', doctorName: 'Dr. Sarah Connor', dateTime: '2026-07-18T10:00', status: 'confirmed', reason: 'Routine cardiovascular check-up.', type: 'OPD' },
  { id: 'appt-2', patientId: 'pat-2', patientName: 'John Doe', doctorId: 'doc-2', doctorName: 'Dr. Robert Chen', dateTime: '2026-07-19T14:30', status: 'pending', reason: 'Child persistent cough.', type: 'OPD' },
  { id: 'appt-3', patientId: 'pat-3', patientName: 'David Johnson', doctorId: 'doc-5', doctorName: 'Dr. Allison Cameron', dateTime: '2026-07-17T09:00', status: 'completed', reason: 'Annual wellness exam.', type: 'Consultation' }
];

export const initialPrescriptions = [
  {
    id: 'presc-1',
    appointmentId: 'appt-3',
    patientId: 'pat-3',
    patientName: 'David Johnson',
    doctorId: 'doc-5',
    doctorName: 'Dr. Allison Cameron',
    date: '2026-07-17',
    diagnosis: 'Mild hypertension and high cholesterol.',
    medicines: [
      { name: 'Lisinopril', dosage: '10mg', frequency: 'Once Daily', duration: '30 Days' },
      { name: 'Atorvastatin', dosage: '20mg', frequency: 'At Bedtime', duration: '30 Days' }
    ],
    notes: 'Reduce sodium intake, walk 30 mins daily. Review in 1 month.'
  }
];

export const initialMedicalRecords = [
  { id: 'rec-1', patientId: 'pat-1', doctorId: 'doc-1', doctorName: 'Dr. Sarah Connor', type: 'history', notes: 'Patient reports occasional palpitations during exercise. Family history of coronary artery disease.', date: '2026-06-12', attachments: [] },
  { id: 'rec-2', patientId: 'pat-3', doctorId: 'doc-5', doctorName: 'Dr. Allison Cameron', type: 'diagnosis', notes: 'Diagnosis: Mild Hypertension. Recommended lifestyle adjustments and prescription issued.', date: '2026-07-17', attachments: [] }
];

export const initialLabReports = [
  { id: 'lab-1', patientId: 'pat-1', patientName: 'Alice Smith', doctorId: 'doc-1', doctorName: 'Dr. Sarah Connor', testName: 'Lipid Profile & ECG', status: 'completed', resultSummary: 'ECG normal. Cholesterol: 220 mg/dL (slightly high), LDL: 135 mg/dL.', reportUrl: '', requestedAt: '2026-07-15T10:00', completedAt: '2026-07-16T15:00' },
  { id: 'lab-2', patientId: 'pat-2', patientName: 'John Doe', doctorId: 'doc-2', doctorName: 'Dr. Robert Chen', testName: 'Complete Blood Count (CBC)', status: 'pending', resultSummary: 'Pending analysis by lab technician.', reportUrl: '', requestedAt: '2026-07-17T11:30', completedAt: null }
];

export const initialMedicines = [
  { id: 'med-1', name: 'Lisinopril', category: 'Antihypertensive', genericName: 'Lisinopril', stockQuantity: 120, reorderLevel: 20, unitPrice: 0.75, manufacturer: 'Pfizer' },
  { id: 'med-2', name: 'Atorvastatin', category: 'Statin', genericName: 'Atorvastatin Calcium', stockQuantity: 15, reorderLevel: 25, unitPrice: 1.20, manufacturer: 'Novartis' },
  { id: 'med-3', name: 'Amoxicillin', category: 'Antibiotic', genericName: 'Amoxicillin Trihydrate', stockQuantity: 200, reorderLevel: 30, unitPrice: 0.50, manufacturer: 'GlaxoSmithKline' },
  { id: 'med-4', name: 'Paracetamol', category: 'Analgesic / Antipyretic', genericName: 'Acetaminophen', stockQuantity: 500, reorderLevel: 50, unitPrice: 0.10, manufacturer: 'Bayer' },
  { id: 'med-5', name: 'Ibuprofen', category: 'NSAID', genericName: 'Ibuprofen', stockQuantity: 350, reorderLevel: 40, unitPrice: 0.15, manufacturer: 'Sanofi' }
];

export const initialBeds = [
  { id: 'bed-1', roomNumber: '101', bedNumber: 'A', type: 'General', occupied: true, patientId: 'pat-1', patientName: 'Alice Smith' },
  { id: 'bed-2', roomNumber: '101', bedNumber: 'B', type: 'General', occupied: false, patientId: null, patientName: null },
  { id: 'bed-3', roomNumber: '102', bedNumber: 'A', type: 'General', occupied: false, patientId: null, patientName: null },
  { id: 'bed-4', roomNumber: '201', bedNumber: 'A', type: 'ICU', occupied: false, patientId: null, patientName: null },
  { id: 'bed-5', roomNumber: '201', bedNumber: 'B', type: 'ICU', occupied: true, patientId: 'pat-3', patientName: 'David Johnson' }
];

export const initialBills = [
  { id: 'bill-1', patientId: 'pat-3', patientName: 'David Johnson', appointmentId: 'appt-3', consultationFee: 150.00, pharmacyFee: 58.50, laboratoryFee: 0.00, roomCharges: 250.00, discount: 20.00, totalAmount: 438.50, status: 'paid', createdAt: '2026-07-17T11:00' },
  { id: 'bill-2', patientId: 'pat-1', patientName: 'Alice Smith', appointmentId: 'appt-1', consultationFee: 120.00, pharmacyFee: 0.00, laboratoryFee: 150.00, roomCharges: 1000.00, discount: 50.00, totalAmount: 1220.00, status: 'unpaid', createdAt: '2026-07-18T10:30' }
];

export const initialPayments = [
  { id: 'pay-1', billId: 'bill-1', patientName: 'David Johnson', amountPaid: 438.50, method: 'insurance', status: 'success', timestamp: '2026-07-17T11:15' }
];

export const initialNotifications = [
  { id: 'notif-1', recipientId: 'user-pat-3', message: 'Your prescription has been added by Dr. Allison Cameron.', read: false, createdAt: '2026-07-17T09:10' },
  { id: 'notif-2', recipientId: 'user-recep-1', message: 'New appointment request for Dr. Sarah Connor.', read: true, createdAt: '2026-07-16T14:00' }
];

// Helper to initialize and retrieve database from localStorage
export const getDB = () => {
  const defaults = {
    departments: initialDepartments,
    doctors: initialDoctors,
    patients: initialPatients,
    staff: initialStaff,
    appointments: initialAppointments,
    prescriptions: initialPrescriptions,
    medicalRecords: initialMedicalRecords,
    labReports: initialLabReports,
    medicines: initialMedicines,
    beds: initialBeds,
    bills: initialBills,
    payments: initialPayments,
    notifications: initialNotifications
  };

  const db = {};
  Object.keys(defaults).forEach(key => {
    const data = localStorage.getItem(`hms_${key}`);
    if (data) {
      db[key] = JSON.parse(data);
    } else {
      localStorage.setItem(`hms_${key}`, JSON.stringify(defaults[key]));
      db[key] = defaults[key];
    }
  });

  // Seed standard user credentials if not set
  if (!localStorage.getItem('hms_users')) {
    const defaultUsers = [
      { uid: 'user-admin', email: 'admin@hospital.com', displayName: 'System Administrator', role: 'admin', password: 'password' },
      { uid: 'user-doc-1', email: 'doctor1@hospital.com', displayName: 'Dr. Sarah Connor', role: 'doctor', password: 'password' },
      { uid: 'user-doc-2', email: 'doctor2@hospital.com', displayName: 'Dr. Robert Chen', role: 'doctor', password: 'password' },
      { uid: 'user-doc-3', email: 'doctor3@hospital.com', displayName: 'Dr. Gregory House', role: 'doctor', password: 'password' },
      { uid: 'user-doc-4', email: 'doctor4@hospital.com', displayName: 'Dr. John Watson', role: 'doctor', password: 'password' },
      { uid: 'user-doc-5', email: 'doctor5@hospital.com', displayName: 'Dr. Allison Cameron', role: 'doctor', password: 'password' },
      { uid: 'user-pat-1', email: 'patient1@hospital.com', displayName: 'Alice Smith', role: 'patient', password: 'password' },
      { uid: 'user-pat-2', email: 'patient2@hospital.com', displayName: 'John Doe', role: 'patient', password: 'password' },
      { uid: 'user-pat-3', email: 'patient3@hospital.com', displayName: 'David Johnson', role: 'patient', password: 'password' },
      { uid: 'user-recep-1', email: 'reception@hospital.com', displayName: 'Rachel Green', role: 'reception', password: 'password' },
      { uid: 'user-pharm-1', email: 'pharmacy@hospital.com', displayName: 'Ross Geller', role: 'pharmacy', password: 'password' },
      { uid: 'user-lab-1', email: 'laboratory@hospital.com', displayName: 'Monica Geller', role: 'laboratory', password: 'password' },
      { uid: 'user-bill-1', email: 'billing@hospital.com', displayName: 'Chandler Bing', role: 'billing', password: 'password' }
    ];
    localStorage.setItem('hms_users', JSON.stringify(defaultUsers));
    db['users'] = defaultUsers;
  } else {
    db['users'] = JSON.parse(localStorage.getItem('hms_users'));
  }

  return db;
};

export const saveDB = (key, data) => {
  localStorage.setItem(`hms_${key}`, JSON.stringify(data));
};
