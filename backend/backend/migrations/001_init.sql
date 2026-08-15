CREATE TABLE patients (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  nic VARCHAR(20) UNIQUE,
  dob DATE,
  gender VARCHAR(10),
  phone VARCHAR(15),
  address TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE doctors (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  specialty VARCHAR(100),
  phone VARCHAR(15),
  email VARCHAR(100) UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) CHECK (role IN ('admin','doctor','receptionist')),
  doctor_id INTEGER REFERENCES doctors(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE appointments (
  id SERIAL PRIMARY KEY,
  patient_id INTEGER REFERENCES patients(id),
  doctor_id INTEGER REFERENCES doctors(id),
  appointment_date TIMESTAMP NOT NULL,
  status VARCHAR(20) DEFAULT 'scheduled', -- scheduled, completed, cancelled
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE bills (
  id SERIAL PRIMARY KEY,
  patient_id INTEGER REFERENCES patients(id),
  appointment_id INTEGER REFERENCES appointments(id),
  amount NUMERIC(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'unpaid', -- unpaid, paid
  created_at TIMESTAMP DEFAULT NOW()
);