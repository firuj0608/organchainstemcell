export const mockDonors = [
  { id: 'D001', name: 'James Harrison', age: 34, bloodType: 'O-', organs: ['Heart', 'Liver', 'Kidneys', 'Lungs'], location: 'New York', registrationDate: '2023-03-15', status: 'Active', hlaType: 'A2-A3-B7-B44-C1-C2', medicalHistory: 'No significant history', contactInfo: 'james.h@email.com' },
  { id: 'D002', name: 'Maria Santos', age: 28, bloodType: 'A+', organs: ['Kidneys', 'Liver', 'Pancreas'], location: 'Los Angeles', registrationDate: '2023-05-22', status: 'Active', hlaType: 'A1-A2-B8-B15-C3-C4', medicalHistory: 'Healthy, non-smoker', contactInfo: 'maria.s@email.com' },
  { id: 'D003', name: 'Robert Chen', age: 45, bloodType: 'B+', organs: ['Kidneys', 'Liver'], location: 'Chicago', registrationDate: '2023-07-10', status: 'Active', hlaType: 'A3-A11-B7-B27-C2-C7', medicalHistory: 'Controlled hypertension', contactInfo: 'r.chen@email.com' },
  { id: 'D004', name: 'Emily Johnson', age: 22, bloodType: 'AB+', organs: ['Heart', 'Lungs', 'Liver', 'Kidneys'], location: 'Houston', registrationDate: '2023-09-01', status: 'Active', hlaType: 'A1-A24-B8-B51-C1-C15', medicalHistory: 'Excellent health', contactInfo: 'emily.j@email.com' },
  { id: 'D005', name: 'Michael Brown', age: 38, bloodType: 'O+', organs: ['Liver', 'Kidneys', 'Pancreas'], location: 'Miami', registrationDate: '2023-11-14', status: 'Active', hlaType: 'A2-A23-B44-B60-C5-C6', medicalHistory: 'No significant history', contactInfo: 'm.brown@email.com' },
  { id: 'D006', name: 'Sarah Kim', age: 31, bloodType: 'A-', organs: ['Kidneys', 'Liver', 'Pancreas'], location: 'New York', registrationDate: '2024-01-20', status: 'Active', hlaType: 'A2-A26-B38-B44-C7-C12', medicalHistory: 'Non-smoker, active lifestyle', contactInfo: 's.kim@email.com' },
  { id: 'D007', name: 'David Wilson', age: 52, bloodType: 'B-', organs: ['Kidneys', 'Liver'], location: 'Chicago', registrationDate: '2024-02-05', status: 'Active', hlaType: 'A3-A29-B7-B57-C6-C8', medicalHistory: 'Type 2 diabetes (controlled)', contactInfo: 'd.wilson@email.com' },
  { id: 'D008', name: 'Lisa Martinez', age: 27, bloodType: 'O+', organs: ['Heart', 'Liver', 'Kidneys', 'Lungs', 'Pancreas'], location: 'Los Angeles', registrationDate: '2024-03-12', status: 'Active', hlaType: 'A1-A2-B8-B40-C2-C7', medicalHistory: 'Marathon runner, excellent health', contactInfo: 'l.martinez@email.com' },
  { id: 'D009', name: 'Thomas Anderson', age: 41, bloodType: 'A+', organs: ['Kidneys', 'Liver', 'Pancreas'], location: 'Dallas', registrationDate: '2024-04-18', status: 'Matched', hlaType: 'A2-A68-B35-B44-C4-C5', medicalHistory: 'No significant history', contactInfo: 't.anderson@email.com' },
  { id: 'D010', name: 'Jennifer Lee', age: 35, bloodType: 'AB-', organs: ['Lungs', 'Heart', 'Kidneys'], location: 'San Francisco', registrationDate: '2024-05-07', status: 'Active', hlaType: 'A11-A24-B27-B51-C1-C3', medicalHistory: 'Healthy non-smoker', contactInfo: 'j.lee@email.com' },
  { id: 'D011', name: 'Carlos Mendez', age: 29, bloodType: 'O-', organs: ['Heart', 'Liver', 'Kidneys', 'Lungs', 'Pancreas'], location: 'Miami', registrationDate: '2024-06-15', status: 'Active', hlaType: 'A1-A3-B7-B8-C2-C4', medicalHistory: 'Athletic, non-smoker', contactInfo: 'c.mendez@email.com' },
  { id: 'D012', name: 'Amanda White', age: 43, bloodType: 'B+', organs: ['Kidneys', 'Liver'], location: 'New York', registrationDate: '2024-07-22', status: 'Pending', hlaType: 'A2-A30-B13-B44-C6-C7', medicalHistory: 'Mild anemia (treated)', contactInfo: 'a.white@email.com' },
  { id: 'D013', name: 'Kevin Zhang', age: 36, bloodType: 'A+', organs: ['Liver', 'Kidneys', 'Pancreas'], location: 'Chicago', registrationDate: '2024-08-10', status: 'Active', hlaType: 'A24-A33-B58-B62-C3-C9', medicalHistory: 'No significant history', contactInfo: 'k.zhang@email.com' },
  { id: 'D014', name: 'Rachel Davis', age: 24, bloodType: 'O+', organs: ['Heart', 'Kidneys', 'Lungs', 'Liver'], location: 'Houston', registrationDate: '2024-09-03', status: 'Active', hlaType: 'A2-A29-B44-B57-C5-C6', medicalHistory: 'Excellent health, yoga instructor', contactInfo: 'r.davis@email.com' },
  { id: 'D015', name: 'Benjamin Moore', age: 47, bloodType: 'AB+', organs: ['Kidneys', 'Liver', 'Pancreas'], location: 'Los Angeles', registrationDate: '2024-10-11', status: 'Active', hlaType: 'A1-A11-B8-B57-C4-C7', medicalHistory: 'Controlled cholesterol', contactInfo: 'b.moore@email.com' },
]

export const mockRecipients = [
  { id: 'R001', name: 'Patricia Adams', age: 58, bloodType: 'O+', neededOrgan: 'Heart', urgency: 'Critical', waitingSince: '2023-01-10', location: 'New York', hlaType: 'A2-A23-B44-B60-C5-C6', diagnosis: 'Dilated Cardiomyopathy', hospital: 'Mount Sinai Medical Center' },
  { id: 'R002', name: 'George Thompson', age: 45, bloodType: 'A+', neededOrgan: 'Liver', urgency: 'Critical', waitingSince: '2023-03-22', location: 'Chicago', hlaType: 'A2-A68-B35-B44-C4-C5', diagnosis: 'Hepatocellular Carcinoma', hospital: 'Northwestern Memorial' },
  { id: 'R003', name: 'Helen Clark', age: 62, bloodType: 'B+', neededOrgan: 'Kidneys', urgency: 'High', waitingSince: '2022-11-05', location: 'Los Angeles', hlaType: 'A3-A11-B7-B27-C2-C7', diagnosis: 'End-Stage Renal Disease', hospital: 'Cedars-Sinai Medical' },
  { id: 'R004', name: 'Frank Robinson', age: 39, bloodType: 'AB+', neededOrgan: 'Lungs', urgency: 'Critical', waitingSince: '2023-06-14', location: 'Houston', hlaType: 'A1-A24-B8-B51-C1-C15', diagnosis: 'Idiopathic Pulmonary Fibrosis', hospital: 'Houston Methodist' },
  { id: 'R005', name: 'Dorothy Lewis', age: 54, bloodType: 'O-', neededOrgan: 'Kidneys', urgency: 'High', waitingSince: '2023-02-28', location: 'Miami', hlaType: 'A1-A3-B7-B8-C2-C4', diagnosis: 'Polycystic Kidney Disease', hospital: 'Jackson Memorial Hospital' },
  { id: 'R006', name: 'Harold Walker', age: 67, bloodType: 'A-', neededOrgan: 'Liver', urgency: 'Medium', waitingSince: '2023-08-19', location: 'New York', hlaType: 'A2-A26-B38-B44-C7-C12', diagnosis: 'Alcoholic Liver Disease (Abstinent)', hospital: 'New York-Presbyterian' },
  { id: 'R007', name: 'Margaret Hall', age: 48, bloodType: 'B-', neededOrgan: 'Kidneys', urgency: 'Medium', waitingSince: '2023-10-07', location: 'Chicago', hlaType: 'A3-A29-B7-B57-C6-C8', diagnosis: 'Diabetic Nephropathy', hospital: 'University of Chicago Medicine' },
  { id: 'R008', name: 'Charles Young', age: 33, bloodType: 'O+', neededOrgan: 'Liver', urgency: 'High', waitingSince: '2024-01-15', location: 'Los Angeles', hlaType: 'A1-A2-B8-B40-C2-C7', diagnosis: 'Wilson Disease', hospital: 'UCLA Medical Center' },
  { id: 'R009', name: 'Barbara King', age: 71, bloodType: 'A+', neededOrgan: 'Heart', urgency: 'Critical', waitingSince: '2023-04-30', location: 'Dallas', hlaType: 'A2-A68-B35-B44-C4-C5', diagnosis: 'Ischemic Cardiomyopathy', hospital: 'UT Southwestern Medical' },
  { id: 'R010', name: 'Richard Scott', age: 42, bloodType: 'AB-', neededOrgan: 'Pancreas', urgency: 'Low', waitingSince: '2024-02-20', location: 'San Francisco', hlaType: 'A11-A24-B27-B51-C1-C3', diagnosis: 'Type 1 Diabetes Mellitus', hospital: 'UCSF Medical Center' },
  { id: 'R011', name: 'Susan Green', age: 55, bloodType: 'O-', neededOrgan: 'Lungs', urgency: 'High', waitingSince: '2023-12-01', location: 'Miami', hlaType: 'A1-A3-B7-B8-C2-C4', diagnosis: 'COPD Stage IV', hospital: 'University of Miami Health' },
  { id: 'R012', name: 'Joseph Baker', age: 60, bloodType: 'B+', neededOrgan: 'Liver', urgency: 'Medium', waitingSince: '2024-03-25', location: 'New York', hlaType: 'A2-A30-B13-B44-C6-C7', diagnosis: 'Primary Biliary Cirrhosis', hospital: 'Mount Sinai Medical Center' },
  { id: 'R013', name: 'Nancy Carter', age: 37, bloodType: 'A+', neededOrgan: 'Kidneys', urgency: 'High', waitingSince: '2024-04-10', location: 'Chicago', hlaType: 'A24-A33-B58-B62-C3-C9', diagnosis: 'Glomerulonephritis', hospital: 'Advocate Trinity Hospital' },
  { id: 'R014', name: 'Edward Mitchell', age: 50, bloodType: 'O+', neededOrgan: 'Heart', urgency: 'Critical', waitingSince: '2024-05-18', location: 'Houston', hlaType: 'A2-A29-B44-B57-C5-C6', diagnosis: 'Hypertrophic Cardiomyopathy', hospital: 'Texas Heart Institute' },
  { id: 'R015', name: 'Linda Perez', age: 44, bloodType: 'AB+', neededOrgan: 'Kidneys', urgency: 'Low', waitingSince: '2024-06-30', location: 'Los Angeles', hlaType: 'A1-A11-B8-B57-C4-C7', diagnosis: 'Lupus Nephritis', hospital: 'Keck Hospital of USC' },
]

export const mockStemCells = [
  { id: 'SC001', donorName: 'Alex Turner', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A1-A2-B8-B44-C2-C7', bloodType: 'O-', preservationDate: '2024-01-15', expiryDate: '2029-01-15', status: 'Active', location: 'New York Cord Blood Bank', temperature: '-196°C', volume: '50mL', tncCount: '2.5×10⁸', viability: '97%' },
  { id: 'SC002', donorName: 'Sophie Williams', cellType: 'Mesenchymal Stem Cells (MSC)', hlaType: 'A2-A3-B7-B35-C1-C4', bloodType: 'A+', preservationDate: '2024-02-20', expiryDate: '2029-02-20', status: 'Active', location: 'National Cord Blood Program', temperature: '-196°C', volume: '35mL', tncCount: '1.8×10⁸', viability: '95%' },
  { id: 'SC003', donorName: 'Marcus Johnson', cellType: 'Induced Pluripotent (iPSC)', hlaType: 'A1-A24-B51-B57-C4-C6', bloodType: 'B+', preservationDate: '2023-11-10', expiryDate: '2028-11-10', status: 'Active', location: 'Mayo Clinic Cell Bank', temperature: '-196°C', volume: '45mL', tncCount: '3.1×10⁸', viability: '98%' },
  { id: 'SC004', donorName: 'Emma Richardson', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A3-A11-B7-B27-C2-C7', bloodType: 'AB+', preservationDate: '2024-03-05', expiryDate: '2029-03-05', status: 'Active', location: 'Johns Hopkins Cell Bank', temperature: '-196°C', volume: '60mL', tncCount: '4.2×10⁸', viability: '99%' },
  { id: 'SC005', donorName: 'Daniel Park', cellType: 'Neural Stem Cells (NSC)', hlaType: 'A2-A29-B44-B57-C5-C6', bloodType: 'O+', preservationDate: '2024-04-12', expiryDate: '2029-04-12', status: 'Active', location: 'Stanford Stem Cell Institute', temperature: '-196°C', volume: '25mL', tncCount: '1.2×10⁸', viability: '93%' },
  { id: 'SC006', donorName: 'Olivia Thompson', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A1-A3-B8-B44-C1-C7', bloodType: 'A-', preservationDate: '2023-09-28', expiryDate: '2024-09-28', status: 'Expiring Soon', location: 'New England Cord Blood Bank', temperature: '-196°C', volume: '40mL', tncCount: '2.0×10⁸', viability: '91%' },
  { id: 'SC007', donorName: 'Ryan Martinez', cellType: 'Endothelial Progenitor Cells', hlaType: 'A2-A23-B44-B60-C5-C6', bloodType: 'O+', preservationDate: '2024-05-20', expiryDate: '2029-05-20', status: 'Active', location: 'Texas Medical Center', temperature: '-196°C', volume: '30mL', tncCount: '1.5×10⁸', viability: '96%' },
  { id: 'SC008', donorName: 'Isabella Garcia', cellType: 'Mesenchymal Stem Cells (MSC)', hlaType: 'A11-A24-B27-B51-C1-C3', bloodType: 'B-', preservationDate: '2024-06-08', expiryDate: '2029-06-08', status: 'Active', location: 'Miami Transplant Institute', temperature: '-196°C', volume: '55mL', tncCount: '3.8×10⁸', viability: '97%' },
  { id: 'SC009', donorName: 'Noah Anderson', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A1-A2-B8-B40-C2-C7', bloodType: 'AB-', preservationDate: '2023-07-14', expiryDate: '2023-07-14', status: 'Expired', location: 'Pacific Cord Blood Bank', temperature: '-196°C', volume: '42mL', tncCount: '2.8×10⁸', viability: '0%' },
  { id: 'SC010', donorName: 'Ava Wilson', cellType: 'Cardiac Stem Cells', hlaType: 'A2-A30-B13-B44-C6-C7', bloodType: 'O+', preservationDate: '2024-07-30', expiryDate: '2029-07-30', status: 'Active', location: 'Cleveland Clinic Cell Bank', temperature: '-196°C', volume: '20mL', tncCount: '0.9×10⁸', viability: '94%' },
  { id: 'SC011', donorName: 'Ethan Brown', cellType: 'Induced Pluripotent (iPSC)', hlaType: 'A24-A33-B58-B62-C3-C9', bloodType: 'A+', preservationDate: '2024-08-15', expiryDate: '2029-08-15', status: 'Active', location: 'Harvard Stem Cell Institute', temperature: '-196°C', volume: '38mL', tncCount: '2.2×10⁸', viability: '98%' },
  { id: 'SC012', donorName: 'Charlotte Davis', cellType: 'Hematopoietic Stem Cells (HSC)', hlaType: 'A1-A11-B8-B57-C4-C7', bloodType: 'B+', preservationDate: '2024-09-02', expiryDate: '2029-09-02', status: 'Active', location: 'Chicago Cord Blood Center', temperature: '-196°C', volume: '48mL', tncCount: '3.5×10⁸', viability: '96%' },
]

export const mockBlockchainHistory = [
  {
    index: 1,
    timestamp: '2024-01-15T08:23:41Z',
    data: {
      type: 'DONOR_REGISTER',
      donorId: 'D001',
      donorName: 'James Harrison',
      bloodType: 'O-',
      organs: ['Heart', 'Liver', 'Kidneys', 'Lungs'],
      registrar: 'Dr. Sarah Mitchell',
      hospital: 'Mount Sinai Medical Center'
    },
    previousHash: '0000000000000000000000000000000000000000000000000000000000000000',
    nonce: 142
  },
  {
    index: 2,
    timestamp: '2024-02-03T14:15:22Z',
    data: {
      type: 'STEM_CELL_ADD',
      sampleId: 'SC001',
      donorName: 'Alex Turner',
      cellType: 'Hematopoietic Stem Cells (HSC)',
      bloodType: 'O-',
      hlaType: 'A1-A2-B8-B44-C2-C7',
      facility: 'New York Cord Blood Bank'
    },
    nonce: 287
  },
  {
    index: 3,
    timestamp: '2024-02-20T09:45:10Z',
    data: {
      type: 'ORGAN_MATCH',
      matchId: 'M001',
      donorId: 'D009',
      recipientId: 'R002',
      organ: 'Liver',
      compatibilityScore: 89,
      approvedBy: 'Dr. James Chen',
      status: 'APPROVED'
    },
    nonce: 456
  },
  {
    index: 4,
    timestamp: '2024-03-10T16:32:55Z',
    data: {
      type: 'RECIPIENT_REGISTER',
      recipientId: 'R001',
      recipientName: 'Patricia Adams',
      bloodType: 'O+',
      neededOrgan: 'Heart',
      urgency: 'Critical',
      hospital: 'Mount Sinai Medical Center'
    },
    nonce: 193
  },
  {
    index: 5,
    timestamp: '2024-04-05T11:20:33Z',
    data: {
      type: 'STEM_CELL_MATCH',
      matchId: 'SM001',
      sampleId: 'SC003',
      recipientId: 'R007',
      hlaScore: 83,
      diagnosis: 'Aplastic Anemia',
      approvedBy: 'Dr. Maria Gonzalez',
      transplantCenter: 'University of Chicago Medicine'
    },
    nonce: 374
  },
]
