export type Language = 'id' | 'en';
export type Theme = 'light' | 'dark';

export interface ProjectMetric {
  id: string;
  label_id: string;
  label_en: string;
  value: string;
  subtext_id?: string;
  subtext_en?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption_id?: string;
  caption_en?: string;
  aspect_ratio?: 'square' | 'landscape' | 'portrait' | 'wide';
  col_span?: 1 | 2 | 3;
  sort_order: number;

  // Mixed project media support.
  media_type?: 'image' | 'video';
  mime_type?: string;
  poster_url?: string;
}

export interface Project {
  id: string;
  slug: string;
  title_id: string;
  title_en: string;
  short_description_id: string;
  short_description_en: string;
  client: string;
  year: string;
  category_id: string;
  category_name?: string;
  role_id: string;
  role_en: string;
  services: string[];
  tools: string[];
  
  // Case Study Sections
  overview_id?: string;
  overview_en?: string;
  challenge_id?: string;
  challenge_en?: string;
  objective_id?: string;
  objective_en?: string;
  strategy_id?: string;
  strategy_en?: string;
  creative_direction_id?: string;
  creative_direction_en?: string;
  process_id?: string;
  process_en?: string;
  solution_id?: string;
  solution_en?: string;
  result_id?: string;
  result_en?: string;
  key_takeaways_id?: string;
  key_takeaways_en?: string;

  cover_image: string;
  thumbnail_image: string;
  accent_color?: string;
  external_url?: string;
  
  featured: boolean;
  published: boolean;
  status: 'published' | 'draft' | 'archived';
  sort_order: number;

  gallery: GalleryItem[];
  metrics: ProjectMetric[];

  seo_title_id?: string;
  seo_title_en?: string;
  seo_description_id?: string;
  seo_description_en?: string;
  
  created_at: string;
  updated_at: string;
}

export interface ProjectCategory {
  id: string;
  slug: string;
  name_id: string;
  name_en: string;
  sort_order: number;
}

export interface ServiceItem {
  id: string;
  group_id: string;
  title_id: string;
  title_en: string;
  description_id: string;
  description_en: string;
  items_id: string[];
  items_en: string[];
  icon: string;
  sort_order: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position_id: string;
  position_en: string;
  period: string;
  location: string;
  description_id: string;
  description_en: string;
  highlights_id?: string[];
  highlights_en?: string[];
  current: boolean;
  sort_order: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree_id: string;
  degree_en: string;
  field_id: string;
  field_en: string;
  period: string;
  location?: string;
  sort_order: number;
}

export interface SkillCapability {
  id: string;
  name_id: string;
  name_en: string;
  category: 'Design' | 'Marketing' | 'Digital & Web' | 'Content' | 'Strategy';
  proficiency?: number;
  sort_order: number;
}

export interface SkillTool {
  id: string;
  name: string;
  category: 'Design' | 'Motion & Video' | 'Development' | 'Marketing & Analytics' | 'Productivity';
  icon?: string;
  sort_order: number;
}

export interface ClientItem {
  id: string;
  name: string;
  logo_url: string;
  website?: string;
  website_url?: string;
  category?: string;
  sort_order: number;
}

export interface TestimonialItem {
  id: string;
  quote_id: string;
  quote_en: string;
  person?: string;
  client_name?: string;
  role?: string;
  client_role?: string;
  company?: string;
  client_company?: string;
  photo_url?: string;
  client_avatar_url?: string;
  rating?: number;
  sort_order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  project_type: string;
  budget_range?: string;
  message: string;
  status: 'unread' | 'read' | 'archived';
  created_at: string;
}

export interface HeroContent {
  name: string;
  tagline_id: string;
  tagline_en: string;
  headline_id?: string;
  headline_en?: string;
  subheadline_id?: string;
  subheadline_en?: string;
  statement_id: string;
  statement_en: string;
  supporting_id: string;
  supporting_en: string;
  avatar_url: string;
  avatar_image?: string;
  badge_id: string;
  badge_en: string;
}

export interface AboutContent {
  headline_id: string;
  headline_en: string;
  bio_id: string;
  bio_en: string;
  philosophy_id: string;
  philosophy_en: string;
  approach_id: string;
  approach_en: string;
  interests_id: string[];
  interests_en: string[];
  image_url: string;
  stats?: { label_id: string; label_en: string; value: string }[];
}

export interface SEOContent {
  site_title_id: string;
  site_title_en: string;
  meta_description_id: string;
  meta_description_en: string;
  og_image_url: string;
  keywords_id: string[];
  keywords_en: string[];
}

export interface SiteSettings {
  website_name: string;
  site_name?: string;
  my_name: string;
  job_title_id: string;
  job_title_en: string;
  email: string;
  whatsapp: string;
  location: string;
  instagram: string;
  social_instagram?: string;
  linkedin: string;
  social_linkedin?: string;
  github: string;
  social_github?: string;
  behance: string;
  social_behance?: string;
  dribbble: string;
  social_dribbble?: string;
  logo_url?: string;
  favicon_url?: string;
  accent_color: string;
  default_seo_title_id: string;
  default_seo_title_en: string;
  default_seo_desc_id: string;
  default_seo_desc_en: string;
  footer_text_id: string;
  footer_text_en: string;
  cv_url: string;
  og_image_url?: string;
  keywords_id?: string[];
  keywords_en?: string[];
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  file_size: number;
  dimensions?: string;
  mime_type: string;
  created_at: string;
}

export type Category = ProjectCategory;
export type ClientLogo = ClientItem;
export type Testimonial = TestimonialItem;
export type Experience = ExperienceItem;
export type Education = EducationItem;
export type ServiceOffering = ServiceItem;

export interface AdminUser {
  id: string;
  email: string;
  role: 'super_admin' | 'editor';
  created_at: string;
}
