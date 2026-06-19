-- Supabase schema (initial)

-- users table managed by auth provider (example)

create table profiles (
  id uuid primary key default gen_random_uuid(),
  auth_uid text unique,
  full_name text,
  role text,
  created_at timestamptz default now(),
  updated_at timestamptz
);

create table courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  metadata jsonb,
  created_at timestamptz default now()
);

create table lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id) on delete cascade,
  title text not null,
  content jsonb,
  order_idx int default 0
);

create table content_items (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references lessons(id) on delete cascade,
  type text,
  url text,
  metadata jsonb
);

create table assignments (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references lessons(id),
  title text,
  due_date timestamptz
);

create table submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid references assignments(id),
  student_id uuid references profiles(id),
  content jsonb,
  grade numeric,
  created_at timestamptz default now()
);

create table exams (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references courses(id),
  title text,
  difficulty text,
  metadata jsonb
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid references exams(id),
  kind text,
  payload jsonb
);

create table attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references profiles(id),
  date date,
  present boolean default false
);

create table achievements (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  key text,
  data jsonb
);

create table progress_logs (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  meta jsonb,
  created_at timestamptz default now()
);

create table adaptive_states (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id),
  state jsonb
);
