-- Run once in Supabase SQL Editor.
-- Allows larger project videos in the existing public portfolio-media bucket.
update storage.buckets
set file_size_limit = 52428800
where id = 'portfolio-media';
