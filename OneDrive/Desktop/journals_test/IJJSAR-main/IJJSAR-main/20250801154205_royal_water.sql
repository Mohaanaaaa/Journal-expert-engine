/*
  # Create tables for journal management system

  1. New Tables
    - `contact_submissions` - Store contact form submissions
    - `paper_submissions` - Store paper submission data
    - `editorial_members` - Store editorial board members
    - `archive_issues` - Store journal issues
    - `archive_articles` - Store articles within issues

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users (admin access)
*/

-- Contact submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  type text NOT NULL DEFAULT 'general',
  status text DEFAULT 'New',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin can manage contact submissions"
  ON contact_submissions
  FOR ALL
  TO authenticated
  USING (true);

-- Paper submissions table
CREATE TABLE IF NOT EXISTS paper_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  manuscript_id text UNIQUE NOT NULL,
  corresponding_author text NOT NULL,
  email text NOT NULL,
  phone text,
  affiliation text NOT NULL,
  co_authors text,
  title text NOT NULL,
  abstract text NOT NULL,
  keywords text NOT NULL,
  category text NOT NULL,
  manuscript_file text,
  cover_letter_file text,
  status text DEFAULT 'Under Review',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE paper_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin can manage paper submissions"
  ON paper_submissions
  FOR ALL
  TO authenticated
  USING (true);

-- Editorial members table
CREATE TABLE IF NOT EXISTS editorial_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  affiliation text NOT NULL,
  specialization text NOT NULL,
  email text NOT NULL,
  experience text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE editorial_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read editorial members"
  ON editorial_members
  FOR SELECT
  USING (true);

CREATE POLICY "Admin can manage editorial members"
  ON editorial_members
  FOR ALL
  TO authenticated
  USING (true);

-- Archive issues table
CREATE TABLE IF NOT EXISTS archive_issues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  volume integer NOT NULL,
  issue integer NOT NULL,
  month text NOT NULL,
  year integer NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(volume, issue, year)
);

ALTER TABLE archive_issues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read archive issues"
  ON archive_issues
  FOR SELECT
  USING (true);

CREATE POLICY "Admin can manage archive issues"
  ON archive_issues
  FOR ALL
  TO authenticated
  USING (true);

-- Archive articles table
CREATE TABLE IF NOT EXISTS archive_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id uuid REFERENCES archive_issues(id) ON DELETE CASCADE,
  title text NOT NULL,
  authors text NOT NULL,
  pages text NOT NULL,
  doi text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE archive_articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read archive articles"
  ON archive_articles
  FOR SELECT
  USING (true);

CREATE POLICY "Admin can manage archive articles"
  ON archive_articles
  FOR ALL
  TO authenticated
  USING (true);

-- Insert default editorial members
INSERT INTO editorial_members (name, title, affiliation, specialization, email, experience) VALUES
('Dr. Sarah Johnson', 'Editor-in-Chief', 'Harvard Business School, USA', 'Strategic Management, Organizational Behavior', 'sarah.johnson@hbs.edu', '15+ years in academic research and publishing'),
('Prof. Michael Chen', 'Associate Editor', 'Stanford University, USA', 'Economics, Financial Markets', 'm.chen@stanford.edu', '12+ years in academic research'),
('Dr. Priya Sharma', 'Associate Editor', 'Indian Institute of Management, India', 'Human Resource Management, Leadership', 'priya.sharma@iim.ac.in', '10+ years in academic research'),
('Prof. James Wilson', 'Associate Editor', 'Oxford University, UK', 'Social Sciences, Public Policy', 'james.wilson@ox.ac.uk', '14+ years in academic research'),
('Dr. Maria Rodriguez', 'Editorial Board Member', 'Universidad de Barcelona, Spain', 'International Business, Marketing', 'maria.rodriguez@ub.edu', '8+ years in academic research'),
('Prof. Ahmed Hassan', 'Editorial Board Member', 'American University of Cairo, Egypt', 'Educational Psychology, Research Methods', 'ahmed.hassan@aucegypt.edu', '11+ years in academic research'),
('Dr. Liu Wei', 'Editorial Board Member', 'Peking University, China', 'Operations Management, Supply Chain', 'liu.wei@pku.edu.cn', '9+ years in academic research'),
('Prof. Emma Thompson', 'Editorial Board Member', 'University of Melbourne, Australia', 'Sustainable Development, Environmental Economics', 'emma.thompson@unimelb.edu.au', '13+ years in academic research'),
('Dr. Rajesh Kumar', 'Editorial Board Member', 'Indian Institute of Technology, India', 'Information Systems, Digital Innovation', 'rajesh.kumar@iit.ac.in', '7+ years in academic research'),
('Prof. Sophie Dubois', 'Editorial Board Member', 'Sorbonne University, France', 'Sociology, Cultural Studies', 'sophie.dubois@sorbonne-universite.fr', '12+ years in academic research')
ON CONFLICT DO NOTHING;