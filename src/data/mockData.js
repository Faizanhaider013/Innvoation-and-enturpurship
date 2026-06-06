// ============================================================
// MOCK DATA — all static, no backend.
// Everything the UI renders comes from this single file.
// ============================================================

// --- Patients (used by doctor queue, detail, prescription) ---
export const patients = [
  {
    id: '1',
    name: 'Ahmed Khan',
    cnic: '42101-1234567-1',
    phone: '0321-4567890',
    age: 34,
    gender: 'Male',
    bloodGroup: 'B+',
    medicalHistory: 'Hypertension, mild diabetes',
    token: 'T-04',
    status: 'In Progress',
    appointmentTime: '10:30 AM',
    doctor: 'Dr. Bilal Ahmed',
    history: [
      {
        date: 'January 2026',
        title: 'Acute URI',
        note: 'Panadol 500mg, Augmentin 625mg. Follow-up in 1 week.',
        icon: 'thermometer',
      },
      {
        date: 'October 2025',
        title: 'Hypertension Follow-up',
        note: 'BP 140/90. Amlodipine 5mg continued. Lifestyle advice.',
        icon: 'heart',
      },
      {
        date: 'June 2025',
        title: 'Annual Checkup',
        note: 'All vitals normal. Blood sugar slightly elevated.',
        icon: 'activity',
      },
    ],
  },
  {
    id: '2',
    name: 'Fatima Malik',
    cnic: '35202-9876543-2',
    phone: '0333-9876543',
    age: 28,
    gender: 'Female',
    bloodGroup: 'O+',
    medicalHistory: 'Iron deficiency anemia',
    token: 'T-05',
    status: 'Waiting',
    appointmentTime: '10:50 AM',
    doctor: 'Dr. Bilal Ahmed',
    history: [
      {
        date: 'March 2026',
        title: 'Prenatal Visit',
        note: '12 weeks. Folic acid & iron prescribed. USG scheduled.',
        icon: 'baby',
      },
      {
        date: 'November 2025',
        title: 'Iron Deficiency',
        note: 'Haemoglobin 9.2. Ferrous sulphate 200mg twice daily.',
        icon: 'droplet',
      },
    ],
  },
  {
    id: '3',
    name: 'Usman Raza',
    cnic: '35401-5551234-3',
    phone: '0345-1112233',
    age: 52,
    gender: 'Male',
    bloodGroup: 'A+',
    medicalHistory: 'Diabetes Type 2, history of gastritis',
    token: 'T-06',
    status: 'Waiting',
    appointmentTime: '11:10 AM',
    doctor: 'Dr. Bilal Ahmed',
    history: [
      {
        date: 'May 2026',
        title: 'Diabetes Review',
        note: 'HbA1c 7.8. Metformin 1g continued. Added Glipizide 5mg.',
        icon: 'activity',
      },
      {
        date: 'February 2026',
        title: 'Dental Referral',
        note: 'Referred to dental for gum infection.',
        icon: 'smile',
      },
      {
        date: 'September 2025',
        title: 'Acute Gastritis',
        note: 'Omeprazole 20mg & antacid. Avoid spicy food.',
        icon: 'zap',
      },
    ],
  },
]

// --- Medicine catalogue for prescription autocomplete ---
export const medicines = [
  'Panadol 500mg',
  'Augmentin 625mg',
  'Omeprazole 20mg',
  'Ibuprofen 400mg',
  'Amoxicillin 500mg',
  'Metformin 500mg',
  'Amlodipine 5mg',
  'Cetirizine 10mg',
  'Flagyl 400mg',
  'Brufen 400mg',
  'Disprin 75mg',
  'Ventolin Inhaler',
  'Nexium 40mg',
  'Lipitor 20mg',
  'Glucophage 500mg',
]

// --- Clinic staff (admin overview + receptionist) ---
export const staff = [
  { name: 'Dr. Bilal Ahmed', role: 'General Physician', initials: 'BA', status: 'On Duty', color: 'green' },
  { name: 'Dr. Sana Tariq', role: 'Gynaecologist', initials: 'ST', status: 'On Duty', color: 'purple' },
  { name: 'Sadia Noor', role: 'Receptionist', initials: 'SN', status: 'On Duty', color: 'blue' },
  { name: 'Ali Murtaza', role: 'Pharmacist', initials: 'AM', status: 'On Break', color: 'orange' },
]

// --- Incoming prescriptions (pharmacist) ---
export const incomingPrescriptions = [
  {
    id: 'rx1',
    patient: 'Ahmed Khan',
    token: 'T-04',
    doctor: 'Dr. Bilal Ahmed',
    time: '11:45 AM',
    diagnosis: 'Acute Upper Respiratory Infection',
    medicines: [
      { name: 'Panadol 500mg', dosage: '500mg', frequency: '3 times daily', duration: '5 days' },
      { name: 'Augmentin 625mg', dosage: '625mg', frequency: '2 times daily', duration: '7 days' },
      { name: 'Omeprazole 20mg', dosage: '20mg', frequency: 'Once daily', duration: '7 days' },
    ],
    isNew: true,
    dispensed: false,
  },
  {
    id: 'rx2',
    patient: 'Fatima Malik',
    token: 'T-02',
    doctor: 'Dr. Sana Tariq',
    time: '10:15 AM',
    diagnosis: 'Iron Deficiency Anemia',
    medicines: [
      { name: 'Ferrous Sulphate 200mg', dosage: '200mg', frequency: '2 times daily', duration: '1 month' },
    ],
    isNew: false,
    dispensed: false,
  },
]

// --- Pharmacist dispensing history ---
export const dispensingHistory = [
  { patient: 'Sara Ali', token: 'T-01', doctor: 'Dr. Bilal Ahmed', medicines: 'Cetirizine 10mg + Panadol 500mg', time: '9:10 AM' },
  { patient: 'Hamid Sheikh', token: 'T-02', doctor: 'Dr. Bilal Ahmed', medicines: 'Augmentin 625mg + Flagyl 400mg', time: '9:35 AM' },
  { patient: 'Fatima Malik', token: 'T-03', doctor: 'Dr. Sana Tariq', medicines: 'Ferrous Sulphate 200mg', time: '10:15 AM' },
]

// --- Admin analytics ---
export const adminStats = {
  todayPatients: 47,
  revenue: 71000,
  targetRevenue: 80000,
  activeStaff: 8,
  prescriptionsToday: 31,
  pendingTokens: 9,
  weeklyData: [
    { day: 'Mon', patients: 38, revenue: 52000 },
    { day: 'Tue', patients: 45, revenue: 63000 },
    { day: 'Wed', patients: 52, revenue: 74000 },
    { day: 'Thu', patients: 41, revenue: 58000 },
    { day: 'Fri', patients: 47, revenue: 71000 },
    { day: 'Sat', patients: 29, revenue: 41000 },
  ],
}

// --- Doctor queue top-stats ---
export const doctorStats = {
  todayPatients: 12,
  currentToken: 'T-04',
  patientsSeen: 3,
  waiting: 9,
}

// --- Appointments list (receptionist token queue) ---
export const appointments = [
  { name: 'Ahmed Khan', token: 'T-04', time: '10:30 AM', doctor: 'Dr. Bilal Ahmed', status: 'In Progress', initials: 'AK' },
  { name: 'Fatima Malik', token: 'T-05', time: '10:50 AM', doctor: 'Dr. Bilal Ahmed', status: 'Waiting', initials: 'FM' },
  { name: 'Usman Raza', token: 'T-06', time: '11:10 AM', doctor: 'Dr. Bilal Ahmed', status: 'Waiting', initials: 'UR' },
  { name: 'Sara Ali', token: 'T-01', time: '9:10 AM', doctor: 'Dr. Bilal Ahmed', status: 'Done', initials: 'SA' },
  { name: 'Hamid Sheikh', token: 'T-02', time: '9:35 AM', doctor: 'Dr. Sana Tariq', status: 'Done', initials: 'HS' },
  { name: 'Ayesha Iqbal', token: 'T-03', time: '10:15 AM', doctor: 'Dr. Sana Tariq', status: 'Done', initials: 'AI' },
  { name: 'Bilal Hussain', token: 'T-07', time: '11:30 AM', doctor: 'Dr. Bilal Ahmed', status: 'Waiting', initials: 'BH' },
  { name: 'Zainab Shah', token: 'T-08', time: '11:50 AM', doctor: 'Dr. Sana Tariq', status: 'Waiting', initials: 'ZS' },
]

// Doctors available for appointment booking
export const doctors = ['Dr. Bilal Ahmed', 'Dr. Sana Tariq']

// Dropdown options used in the prescription writer
export const dosageOptions = ['500mg', '250mg', '1g', '625mg', '20mg', '40mg']
export const frequencyOptions = ['3 times daily', '2 times daily', 'Once at night', 'As needed']
export const durationOptions = ['5 days', '7 days', '10 days', '1 month']

// Appointment time slots (9:00 AM – 1:00 PM, 20-min intervals)
// taken slots are not clickable in the UI.
export const timeSlots = [
  { time: '9:00 AM', taken: true },
  { time: '9:20 AM', taken: false },
  { time: '9:40 AM', taken: false },
  { time: '10:00 AM', taken: true },
  { time: '10:20 AM', taken: false },
  { time: '10:40 AM', taken: true },
  { time: '11:00 AM', taken: false },
  { time: '11:20 AM', taken: false },
  { time: '11:40 AM', taken: false },
  { time: '12:00 PM', taken: true },
  { time: '12:20 PM', taken: false },
  { time: '12:40 PM', taken: false },
  { time: '1:00 PM', taken: false },
]
