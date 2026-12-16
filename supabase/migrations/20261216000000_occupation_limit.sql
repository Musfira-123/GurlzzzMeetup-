-- Allow longer answers to "What do you currently do?" (was 120 characters).
alter table public.applications drop constraint if exists applications_occupation_check;
alter table public.applications
  add constraint applications_occupation_check check (char_length(occupation) between 2 and 1000);
