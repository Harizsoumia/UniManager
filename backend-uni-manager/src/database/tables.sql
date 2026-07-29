-- Create the database
CREATE DATABASE university_manager;

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS CITEXT;

-- University Table
CREATE TABLE university (
    id UUID DEFAULT uuid_generate_v4 () PRIMARY KEY,
    name CITEXT NOT NULL UNIQUE,
    location TEXT NOT NULL,
    director_name CITEXT NOT NULL
);

-- Faculty Table
CREATE TABLE faculty (
    id UUID DEFAULT uuid_generate_v4 () PRIMARY KEY,
    name CITEXT NOT NULL UNIQUE,
    university_id UUID NOT NULL
);

-- Department Table
CREATE TABLE department (
    id UUID DEFAULT uuid_generate_v4 () PRIMARY KEY,
    name CITEXT NOT NULL UNIQUE,
    faculty_id UUID NOT NULL
);

-- Year Table
CREATE TABLE year (
    id UUID DEFAULT uuid_generate_v4 () PRIMARY KEY,
    year_name CITEXT NOT NULL UNIQUE,
    department_id UUID NOT NULL
);

-- Student Table
CREATE TABLE student (
    id UUID DEFAULT uuid_generate_v4 () PRIMARY KEY,
    name CITEXT NOT NULL,
    email CITEXT UNIQUE,
    year_id UUID NOT NULL
);

-- Module Table
CREATE TABLE module (
    id UUID DEFAULT uuid_generate_v4 () PRIMARY KEY,
    name CITEXT NOT NULL UNIQUE,
    year_id UUID NOT NULL
);

-- Note Table
CREATE TABLE note (
    id UUID DEFAULT uuid_generate_v4 () PRIMARY KEY,
    student_id UUID NOT NULL,
    module_id UUID NOT NULL,
    score NUMERIC(5, 2) CHECK (
        score >= 0
        AND score <= 100
        )
);