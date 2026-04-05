import { Blockchain } from '../utils/blockchain.js'

// ── Users ─────────────────────────────────────────────────────────────────────
export const USERS = [
  { id: 'u1', username: 'admin',       password: 'admin123',  role: 'Admin',       name: 'Dr. Admin User',       initials: 'AU', email: 'admin@organchain.med',       department: 'System Administration' },
  { id: 'u2', username: 'doctor',      password: 'doctor123', role: 'Surgeon',     name: 'Dr. Sarah Mitchell',   initials: 'SM', email: 'sarah.mitchell@organchain.med', department: 'Transplant Surgery' },
  { id: 'u3', username: 'coordinator', password: 'coord123',  role: 'Coordinator', name: 'James Coordinator',    initials: 'JC', email: 'james.c@organchain.med',     department: 'Organ Procurement' },
  { id: 'u4', username: 'nurse',       password: 'nurse123',  role: 'Nurse',       name: 'Emily Chen',           initials: 'EC', email: 'emily.chen@organchain.med',  department: 'Critical Care' },
]

// ── Blockchain ────────────────────────────────────────────────────────────────
export const blockchain = new Blockchain(2)

// Pre-seed with some history
;[
  { type: 'DONOR_REGISTER',     donorId: 'D001', donorName: 'James Harrison',  bloodType: 'O-',  organs: ['Heart', 'Liver'] },
  { type: 'DONOR_REGISTER',     donorId: 'D002', donorName: 'Sophie Williams', bloodType: 'A+',  organs: ['Kidneys'] },
  { type: 'RECIPIENT_REGISTER', recipientId: 'R001', recipientName: 'Patricia Adams', neededOrgan: 'Heart', urgency: 'Critical' },
  { type: 'ORGAN_MATCH',        matchId: 'M001', donorName: 'James Harrison', recipientName: 'Patricia Adams', organ: 'Heart', score: 94 },
  { type: 'STEM_CELL_ADD',      sampleId: 'SC001', donorName: 'Alex Turner', cellType: 'HSC', bloodType: 'O-' },
  { type: 'ORGAN_SHIPMENT_INITIATED', shipmentId: 'SH001', organType: 'Heart', donorHospital: 'Mount Sinai', recipientHospital: 'Johns Hopkins' },
].forEach(d => blockchain.addBlock(d))

// ── Donors ────────────────────────────────────────────────────────────────────
export const donors = [
  { id: 'D001', name: 'James Harrison',  age: 34, bloodType: 'O-',  organs: ['Heart','Liver'],           location: 'New York, NY',     hospital: 'Mount Sinai Medical',     status: 'Active',  hlaType: 'A1-A2-B8-B44-C2-C7',  registrationDate: '2025-12-01' },
  { id: 'D002', name: 'Sophie Williams', age: 28, bloodType: 'A+',  organs: ['Kidneys'],                 location: 'Los Angeles, CA',  hospital: 'UCLA Medical Center',      status: 'Matched', hlaType: 'A2-A3-B7-B35-C1-C4',  registrationDate: '2025-11-15' },
  { id: 'D003', name: 'Marcus Johnson',  age: 45, bloodType: 'B+',  organs: ['Liver','Kidneys','Lungs'], location: 'Chicago, IL',      hospital: 'Northwestern Memorial',    status: 'Active',  hlaType: 'A1-A24-B51-B57-C4-C6', registrationDate: '2025-10-22' },
  { id: 'D004', name: 'Emma Richardson', age: 31, bloodType: 'AB+', organs: ['Corneas'],                 location: 'Boston, MA',       hospital: 'Massachusetts General',    status: 'Active',  hlaType: 'A3-A11-B7-B27-C2-C7', registrationDate: '2025-09-30' },
  { id: 'D005', name: 'Daniel Park',     age: 52, bloodType: 'O+',  organs: ['Kidneys','Pancreas'],      location: 'Houston, TX',      hospital: 'Houston Methodist',        status: 'Pending', hlaType: 'A2-A29-B44-B57-C5-C6', registrationDate: '2026-01-10' },
  { id: 'D006', name: 'Aisha Patel',     age: 26, bloodType: 'A-',  organs: ['Heart','Lungs'],           location: 'Miami, FL',        hospital: 'Jackson Memorial',         status: 'Active',  hlaType: 'A1-A11-B7-B44-C2-C5', registrationDate: '2026-01-18' },
  { id: 'D007', name: 'Carlos Mendez',   age: 39, bloodType: 'B-',  organs: ['Liver'],                   location: 'Dallas, TX',       hospital: 'UT Southwestern',          status: 'Active',  hlaType: 'A2-A3-B44-B51-C1-C6', registrationDate: '2026-02-02' },
  { id: 'D008', name: 'Lisa Chang',      age: 29, bloodType: 'O+',  organs: ['Kidneys','Liver'],         location: 'Seattle, WA',      hospital: 'UW Medical Center',        status: 'Active',  hlaType: 'A1-A2-B8-B60-C3-C7',  registrationDate: '2026-02-14' },
  { id: 'D009', name: 'Ryan Mitchell',   age: 41, bloodType: 'AB-', organs: ['Pancreas'],                location: 'Phoenix, AZ',      hospital: 'Mayo Clinic Phoenix',       status: 'Pending', hlaType: 'A2-A23-B44-B60-C5-C6', registrationDate: '2026-02-28' },
  { id: 'D010', name: 'Maria Santos',    age: 33, bloodType: 'O-',  organs: ['Heart','Kidneys'],         location: 'San Diego, CA',    hospital: 'Scripps Memorial',         status: 'Active',  hlaType: 'A1-A3-B7-B8-C4-C7',   registrationDate: '2026-03-05' },
]

// ── Recipients ────────────────────────────────────────────────────────────────
export const recipients = [
  { id: 'R001', name: 'Patricia Adams',  age: 58, bloodType: 'O-',  neededOrgan: 'Heart',    urgency: 'Critical', waitingSince: '2025-08-15', location: 'Baltimore, MD',    hospital: 'Johns Hopkins Hospital',   hlaType: 'A1-A2-B8-B44-C2-C7',  diagnosis: 'Dilated Cardiomyopathy' },
  { id: 'R002', name: 'George Thompson', age: 63, bloodType: 'A+',  neededOrgan: 'Liver',    urgency: 'High',     waitingSince: '2025-09-01', location: 'Chicago, IL',       hospital: 'Northwestern Memorial',    hlaType: 'A2-A3-B7-B35-C1-C4',  diagnosis: 'Hepatocellular Carcinoma' },
  { id: 'R003', name: 'Helen Clark',     age: 44, bloodType: 'B+',  neededOrgan: 'Kidneys',  urgency: 'High',     waitingSince: '2025-10-20', location: 'Los Angeles, CA',  hospital: 'Cedars-Sinai Medical',     hlaType: 'A1-A24-B51-B57-C4-C6', diagnosis: 'End-Stage Renal Disease' },
  { id: 'R004', name: 'Frank Robinson',  age: 51, bloodType: 'AB+', neededOrgan: 'Lungs',    urgency: 'Critical', waitingSince: '2025-11-10', location: 'Rochester, MN',    hospital: 'Mayo Clinic',              hlaType: 'A3-A11-B7-B27-C2-C7', diagnosis: 'Cystic Fibrosis' },
  { id: 'R005', name: 'Susan Torres',    age: 47, bloodType: 'O+',  neededOrgan: 'Liver',    urgency: 'Medium',   waitingSince: '2025-12-01', location: 'Atlanta, GA',       hospital: 'Emory University Hospital', hlaType: 'A2-A29-B44-B57-C5-C6', diagnosis: 'Primary Biliary Cholangitis' },
  { id: 'R006', name: 'Michael Brown',   age: 35, bloodType: 'A-',  neededOrgan: 'Kidneys',  urgency: 'High',     waitingSince: '2026-01-05', location: 'Philadelphia, PA', hospital: 'Penn Medicine',            hlaType: 'A1-A11-B7-B44-C2-C5', diagnosis: 'Polycystic Kidney Disease' },
  { id: 'R007', name: 'Jennifer Walsh',  age: 29, bloodType: 'O-',  neededOrgan: 'Heart',    urgency: 'Critical', waitingSince: '2026-01-15', location: 'Denver, CO',        hospital: 'UCHealth University',      hlaType: 'A2-A3-B44-B51-C1-C6', diagnosis: 'Hypertrophic Cardiomyopathy' },
  { id: 'R008', name: 'Kevin Park',      age: 55, bloodType: 'B-',  neededOrgan: 'Pancreas', urgency: 'Medium',   waitingSince: '2026-02-10', location: 'Minneapolis, MN',  hospital: 'Hennepin Healthcare',      hlaType: 'A1-A2-B8-B60-C3-C7',  diagnosis: 'Type 1 Diabetes w/ Nephropathy' },
  { id: 'R009', name: 'Amanda Foster',   age: 66, bloodType: 'AB+', neededOrgan: 'Corneas',  urgency: 'Low',      waitingSince: '2026-02-20', location: 'Portland, OR',     hospital: 'OHSU Hospital',            hlaType: 'A2-A23-B44-B60-C5-C6', diagnosis: 'Corneal Endothelial Dystrophy' },
  { id: 'R010', name: 'David Lin',       age: 42, bloodType: 'A+',  neededOrgan: 'Liver',    urgency: 'High',     waitingSince: '2026-03-01', location: 'San Francisco, CA', hospital: 'UCSF Medical Center',     hlaType: 'A1-A3-B7-B8-C4-C7',   diagnosis: 'Alcoholic Liver Disease' },
]

// ── Stem Cells ────────────────────────────────────────────────────────────────
export const stemCells = [
  { id: 'SC001', donorName: 'Alex Turner',     cellType: 'HSC',  bloodType: 'O-',  hlaType: 'A1-A2-B8-B44-C2-C7',   volume: '50mL', viability: '97%', preservationDate: '2026-01-10', expiryDate: '2027-01-10', status: 'Active',        location: 'New York Cord Blood Bank' },
  { id: 'SC002', donorName: 'Emma Lee',        cellType: 'MSC',  bloodType: 'A+',  hlaType: 'A2-A3-B7-B35-C1-C4',   volume: '35mL', viability: '95%', preservationDate: '2026-02-15', expiryDate: '2027-02-15', status: 'Active',        location: 'National Cord Blood Program' },
  { id: 'SC003', donorName: 'Victor Patel',    cellType: 'iPSC', bloodType: 'B+',  hlaType: 'A1-A24-B51-B57-C4-C6', volume: '45mL', viability: '98%', preservationDate: '2025-11-01', expiryDate: '2026-11-01', status: 'Active',        location: 'Mayo Clinic Cell Bank' },
  { id: 'SC004', donorName: 'Clara Nguyen',    cellType: 'HSC',  bloodType: 'AB+', hlaType: 'A3-A11-B7-B27-C2-C7',  volume: '60mL', viability: '99%', preservationDate: '2026-03-01', expiryDate: '2027-03-01', status: 'Active',        location: 'Johns Hopkins Cell Bank' },
  { id: 'SC005', donorName: 'Noah Williams',   cellType: 'NSC',  bloodType: 'O+',  hlaType: 'A2-A29-B44-B57-C5-C6', volume: '25mL', viability: '93%', preservationDate: '2025-12-20', expiryDate: '2026-06-20', status: 'ExpiringSoon',  location: 'Stanford Stem Cell Institute' },
  { id: 'SC006', donorName: 'Isabella Torres', cellType: 'MSC',  bloodType: 'A-',  hlaType: 'A2-A23-B44-B60-C5-C6', volume: '30mL', viability: '96%', preservationDate: '2026-01-25', expiryDate: '2027-01-25', status: 'Active',        location: 'Texas Medical Center' },
]

// ── Match History ─────────────────────────────────────────────────────────────
export const matchHistory = [
  { matchId: 'M001', donorId: 'D001', donorName: 'James Harrison',  recipientId: 'R001', recipientName: 'Patricia Adams', organ: 'Heart',  compatibilityScore: 94, timestamp: '2026-01-20T14:30:00Z', status: 'COMPLETED' },
  { matchId: 'M002', donorId: 'D003', donorName: 'Marcus Johnson',  recipientId: 'R002', recipientName: 'George Thompson', organ: 'Liver',  compatibilityScore: 88, timestamp: '2026-02-10T09:15:00Z', status: 'PENDING_REVIEW' },
]

// ── Organ Listings ────────────────────────────────────────────────────────────
export const organListings = [
  { id: 'OM001', organType: 'Heart',   bloodType: 'O-',  donorName: 'James Harrison',  donorAge: 34, hospital: 'Mount Sinai Medical Center',  location: 'New York, NY',      preservation: 'Hypothermic Machine Perfusion', viabilityWindow: '4–6 hrs',   hlaType: 'A2-A3-B7-B44-C1-C2',  urgency: 'Critical', status: 'Available', listedDate: '2026-03-29', certifiedBy: 'Dr. Sarah Mitchell',  description: 'Type O-negative heart. Universal donor. Full serological screening completed.', txHash: '0x3f4a...b12c' },
  { id: 'OM002', organType: 'Liver',   bloodType: 'A+',  donorName: 'Maria Santos',    donorAge: 28, hospital: 'UCLA Medical Center',          location: 'Los Angeles, CA',   preservation: 'Cold Ischemia Storage (4°C)',   viabilityWindow: '12–24 hrs', hlaType: 'A1-A2-B8-B15-C3-C4',  urgency: 'High',     status: 'Available', listedDate: '2026-03-28', certifiedBy: 'Dr. James Rodriguez', description: 'Healthy liver from 28-year-old. Biopsy <5% steatosis. Excellent function.', txHash: '0x7c1d...e45f' },
  { id: 'OM003', organType: 'Kidneys', bloodType: 'B+',  donorName: 'Robert Chen',     donorAge: 45, hospital: 'Northwestern Memorial',        location: 'Chicago, IL',       preservation: 'Hypothermic Machine Perfusion', viabilityWindow: '24–36 hrs', hlaType: 'A3-A11-B7-B27-C2-C7', urgency: 'High',     status: 'Available', listedDate: '2026-03-27', certifiedBy: 'Dr. Patricia Lee',    description: 'Kidney pair. CIT < 12 hours. Both kidneys fully screened and machine-perfused.', txHash: '0xab2e...9f30' },
  { id: 'OM004', organType: 'Lungs',   bloodType: 'AB+', donorName: 'Emily Johnson',   donorAge: 22, hospital: 'Houston Methodist',            location: 'Houston, TX',       preservation: 'Normothermic Machine Perfusion', viabilityWindow: '4–6 hrs',  hlaType: 'A1-A24-B8-B51-C1-C15', urgency: 'Critical', status: 'Reserved',  listedDate: '2026-03-29', certifiedBy: 'Dr. Michael Wang',    description: 'Bilateral lung donation. PF ratio >300. Bronchoscopy clear. EVLP-evaluated.', txHash: '0x5b3a...c78d' },
  { id: 'OM005', organType: 'Heart',   bloodType: 'O+',  donorName: 'Lisa Martinez',   donorAge: 27, hospital: 'Jackson Memorial Hospital',    location: 'Miami, FL',         preservation: 'Hypothermic Machine Perfusion', viabilityWindow: '4–6 hrs',   hlaType: 'A1-A2-B8-B40-C2-C7',  urgency: 'Critical', status: 'Available', listedDate: '2026-03-29', certifiedBy: 'Dr. Amanda Chen',     description: 'Heart from marathon runner. EF > 65%. Coronary angiography normal.', txHash: '0xd4f1...1a7e' },
  { id: 'OM006', organType: 'Corneas', bloodType: 'A-',  donorName: 'Sarah Kim',       donorAge: 31, hospital: 'New York-Presbyterian',       location: 'New York, NY',      preservation: 'Cold Ischemia Storage (4°C)',   viabilityWindow: '7–14 days', hlaType: 'A2-A26-B38-B44-C7-C12', urgency: 'Low',    status: 'Available', listedDate: '2026-03-25', certifiedBy: 'Dr. Rachel Torres',   description: 'Cornea pair. Endothelial cell count >2800/mm². No anterior segment pathology.', txHash: '0xf7a3...2d9c' },
]

// ── Stem Cell Marketplace ────────────────────────────────────────────────────
export const marketplaceListings = [
  { id: 'ML001', donorName: 'Alex Turner',    cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A1-A2-B8-B44-C2-C7',   bloodType: 'O-',  viability: '97%', volume: '50mL', tncCount: '2.5×10⁸', listingType: 'Donation', price: 0,     status: 'Available', listedDate: '2024-01-15', location: 'New York Cord Blood Bank',     description: 'High-viability HSC. Full screening completed.', txHash: '0x3f4a...b12c' },
  { id: 'ML002', donorName: 'Sophie Williams', cellType: 'Mesenchymal Stem Cells (MSC)',   hlaType: 'A2-A3-B7-B35-C1-C4',   bloodType: 'A+',  viability: '95%', volume: '35mL', tncCount: '1.8×10⁸', listingType: 'Sale',     price: 12500, status: 'Available', listedDate: '2024-02-20', location: 'National Cord Blood Program',  description: 'Premium MSC with excellent differentiation potential.', txHash: '0x7c1d...e45f' },
  { id: 'ML003', donorName: 'Marcus Johnson',  cellType: 'Induced Pluripotent (iPSC)',     hlaType: 'A1-A24-B51-B57-C4-C6', bloodType: 'B+',  viability: '98%', volume: '45mL', tncCount: '3.1×10⁸', listingType: 'Sale',     price: 28000, status: 'Available', listedDate: '2023-11-10', location: 'Mayo Clinic Cell Bank',        description: 'Research-grade iPSC. Verified pluripotency markers.', txHash: '0xab2e...9f30' },
  { id: 'ML004', donorName: 'Emma Richardson', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A3-A11-B7-B27-C2-C7', bloodType: 'AB+', viability: '99%', volume: '60mL', tncCount: '4.2×10⁸', listingType: 'Donation', price: 0,     status: 'Available', listedDate: '2024-03-05', location: 'Johns Hopkins Cell Bank',      description: 'Exceptional purity and viability. Universal AB+ recipient compatibility.', txHash: '0x5b3a...c78d' },
]

// ── Shipments ────────────────────────────────────────────────────────────────
const STAGES = ['HARVESTED','PRESERVED','DISPATCHED','IN_TRANSIT','ARRIVED','VERIFIED','DELIVERED']

export const shipments = [
  {
    id: 'SH001', organType: 'Heart', bloodType: 'O+', donorName: 'James Harrison',
    donorHospital: 'Mount Sinai Medical Center', donorCity: 'New York, NY',
    recipientName: 'Patricia Adams', recipientHospital: 'Johns Hopkins Hospital',
    recipientCity: 'Baltimore, MD', priority: 'Critical', currentStageKey: 'IN_TRANSIT',
    temperature: '-4°C', viabilityHours: 4, elapsedHours: 2.5, distance: '185 mi',
    transport: 'Air Ambulance', courier: 'MedAir Express', courierContact: '+1-555-0182',
    currentLocation: 'Airspace — JFK to BWI', eta: '1h 30m',
    startedAt: '2026-03-29T08:00:00Z', notes: 'Critical priority. Ischemia time must not exceed 4 hours.',
    steps: [
      { stageKey: 'HARVESTED',  done: true,  ts: '2026-03-29T08:00:00Z', location: 'Mount Sinai, New York',   txHash: '0x3a1f...b7c2' },
      { stageKey: 'PRESERVED',  done: true,  ts: '2026-03-29T08:20:00Z', location: 'Mount Sinai, New York',   txHash: '0x9d4e...1a3f' },
      { stageKey: 'DISPATCHED', done: true,  ts: '2026-03-29T09:10:00Z', location: 'JFK Airport, New York',   txHash: '0xc7b2...8e91' },
      { stageKey: 'IN_TRANSIT', done: true,  ts: '2026-03-29T09:45:00Z', location: 'Airspace — JFK to BWI',   txHash: '0xf3a8...5d14' },
      { stageKey: 'ARRIVED',    done: false, ts: null,                    location: 'BWI Airport, Baltimore',  txHash: null },
      { stageKey: 'VERIFIED',   done: false, ts: null,                    location: 'Johns Hopkins Hospital',  txHash: null },
      { stageKey: 'DELIVERED',  done: false, ts: null,                    location: 'Johns Hopkins Hospital',  txHash: null },
    ],
  },
  {
    id: 'SH002', organType: 'Liver', bloodType: 'A+', donorName: 'Maria Santos',
    donorHospital: 'UCLA Medical Center', donorCity: 'Los Angeles, CA',
    recipientName: 'George Thompson', recipientHospital: 'Northwestern Memorial',
    recipientCity: 'Chicago, IL', priority: 'High', currentStageKey: 'VERIFIED',
    temperature: '2°C', viabilityHours: 12, elapsedHours: 9, distance: '1,745 mi',
    transport: 'Commercial Flight + Ground', courier: 'LifeFlight Network', courierContact: '+1-555-0247',
    currentLocation: 'Northwestern Memorial Hospital', eta: '30m',
    startedAt: '2026-03-29T00:00:00Z', notes: 'Secondary transport team on standby.',
    steps: [
      { stageKey: 'HARVESTED',  done: true,  ts: '2026-03-29T00:00:00Z', location: 'UCLA Medical Center',     txHash: '0x1b2c...a4d5' },
      { stageKey: 'PRESERVED',  done: true,  ts: '2026-03-29T00:30:00Z', location: 'UCLA Medical Center',     txHash: '0x4e7f...3c12' },
      { stageKey: 'DISPATCHED', done: true,  ts: '2026-03-29T01:15:00Z', location: 'LAX Airport',             txHash: '0x8a3d...7e45' },
      { stageKey: 'IN_TRANSIT', done: true,  ts: '2026-03-29T02:00:00Z', location: 'Airspace — LAX to ORD',  txHash: '0xd2b1...9f63' },
      { stageKey: 'ARRIVED',    done: true,  ts: '2026-03-29T07:30:00Z', location: "O'Hare Int'l, Chicago",  txHash: '0xe5c4...2a87' },
      { stageKey: 'VERIFIED',   done: true,  ts: '2026-03-29T08:50:00Z', location: 'Northwestern Memorial',  txHash: '0x6f19...b3c0' },
      { stageKey: 'DELIVERED',  done: false, ts: null,                    location: 'Northwestern Memorial',  txHash: null },
    ],
  },
]
