-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Enum for user types (DJ vs Fan)
CREATE TYPE public.user_type AS ENUM ('dj', 'fan', 'unknown');

-- Enum for access cycle phases
CREATE TYPE public.access_cycle_phase AS ENUM ('preview_signal', 'early_access', 'download_window', 'closed');

-- Enum for demo submission status
CREATE TYPE public.submission_status AS ENUM ('pending', 'reviewed', 'accepted', 'rejected');

-- Enum for contact subjects
CREATE TYPE public.contact_subject AS ENUM ('general', 'releases', 'partnerships');

-- Access Cycles table
CREATE TABLE public.access_cycles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  artist_name TEXT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  current_phase access_cycle_phase NOT NULL DEFAULT 'preview_signal',
  preview_link TEXT,
  download_link TEXT,
  cover_image_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Early Access List (for cycle downloads)
CREATE TABLE public.early_access_list (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  cycle_id UUID REFERENCES public.access_cycles(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  country TEXT,
  user_type user_type NOT NULL DEFAULT 'unknown',
  agreed_terms BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Demo Submissions
CREATE TABLE public.demo_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_name TEXT NOT NULL,
  email TEXT NOT NULL,
  private_link TEXT NOT NULL,
  description TEXT,
  agreed_original_work BOOLEAN NOT NULL DEFAULT false,
  status submission_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Contact Submissions
CREATE TABLE public.contact_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject contact_subject NOT NULL DEFAULT 'general',
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Artist Broadcasts (ephemeral messages)
CREATE TABLE public.artist_broadcasts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  artist_name TEXT NOT NULL,
  message TEXT NOT NULL,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Inner Moments (Fan Wall)
CREATE TABLE public.inner_moments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  country TEXT NOT NULL,
  first_name TEXT NOT NULL,
  message TEXT NOT NULL,
  is_approved BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Demo Intake Status (to control when submissions are open)
CREATE TABLE public.demo_intake_status (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  is_open BOOLEAN NOT NULL DEFAULT false,
  next_intake_date DATE,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.access_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.early_access_list ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demo_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artist_broadcasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inner_moments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demo_intake_status ENABLE ROW LEVEL SECURITY;

-- Public read policies for visible content
CREATE POLICY "Public can view active access cycles"
ON public.access_cycles FOR SELECT
USING (is_active = true);

CREATE POLICY "Public can view visible broadcasts"
ON public.artist_broadcasts FOR SELECT
USING (is_visible = true AND (expires_at IS NULL OR expires_at > now()));

CREATE POLICY "Public can view approved inner moments"
ON public.inner_moments FOR SELECT
USING (is_approved = true);

CREATE POLICY "Public can view demo intake status"
ON public.demo_intake_status FOR SELECT
USING (true);

-- Insert policies for public forms
CREATE POLICY "Anyone can submit to early access list"
ON public.early_access_list FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can submit demos when open"
ON public.demo_submissions FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can submit contact forms"
ON public.contact_submissions FOR INSERT
WITH CHECK (true);

CREATE POLICY "Anyone can submit inner moments"
ON public.inner_moments FOR INSERT
WITH CHECK (true);

-- Trigger for updated_at
CREATE TRIGGER update_access_cycles_updated_at
BEFORE UPDATE ON public.access_cycles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert initial demo intake status (closed by default)
INSERT INTO public.demo_intake_status (is_open, next_intake_date) 
VALUES (false, NULL);

-- Insert sample inner moments (placeholder content)
INSERT INTO public.inner_moments (country, first_name, message, is_approved) VALUES
('Berlin', 'Lena', 'I first heard this track walking home at 3am. The city felt quieter for a few minutes.', true),
('São Paulo', 'Rafael', 'I played it once during a late set. No one asked the name, but everyone stayed.', true),
('Tokyo', 'M.', 'It wasn''t the track. It was the space it created.', true),
('Amsterdam', 'Joris', 'The kind of sound you don''t share. You just keep it.', true);