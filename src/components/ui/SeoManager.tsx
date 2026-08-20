import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';

function setMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([key, value]) => el!.setAttribute(key, value));
}

export const SeoManager: React.FC = () => {
  const { currentPath, language, settings, seo, projects } = useApp();

  useEffect(() => {
    const isId = language === 'id';
    const path = currentPath || '/';
    const configuredSiteUrl = String((import.meta as any).env?.VITE_SITE_URL || '').trim().replace(/\/$/, '');
    const siteBaseUrl = /^https?:\/\//i.test(configuredSiteUrl) ? configuredSiteUrl : window.location.origin;
    const baseTitle = isId ? seo.site_title_id : seo.site_title_en;
    const baseDescription = isId ? seo.meta_description_id : seo.meta_description_en;
    let title = baseTitle;
    let description = baseDescription;
    let image = seo.og_image_url || settings.og_image_url || '';

    if (path === '/work') title = `Work — ${settings.my_name}`;
    else if (path === '/about') title = `${isId ? 'Tentang' : 'About'} — ${settings.my_name}`;
    else if (path === '/resume') title = `Resume — ${settings.my_name}`;
    else if (path === '/contact') title = `${isId ? 'Kontak' : 'Contact'} — ${settings.my_name}`;
    else if (path.startsWith('/work/')) {
      const slug = decodeURIComponent(path.replace('/work/', ''));
      const project = projects.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
      if (project) {
        title = (isId ? project.seo_title_id : project.seo_title_en) || `${isId ? project.title_id : project.title_en} — ${settings.my_name}`;
        description = (isId ? project.seo_description_id : project.seo_description_en) || (isId ? project.short_description_id : project.short_description_en);
        image = project.cover_image || project.thumbnail_image || image;
      }
    }

    document.documentElement.lang = language;
    document.title = title;
    setMeta('meta[name="description"]', { name: 'description', content: description || '' });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    setMeta('meta[property="og:description"]', { property: 'og:description', content: description || '' });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: path.startsWith('/work/') ? 'article' : 'website' });
    if (image) setMeta('meta[property="og:image"]', { property: 'og:image', content: image });
    setMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description || '' });
    if (image) setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image });
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: path.startsWith('/admin') ? 'noindex,nofollow' : 'index,follow,max-image-preview:large',
    });

    if (settings.favicon_url) {
      let favicon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (!favicon) {
        favicon = document.createElement('link');
        favicon.rel = 'icon';
        document.head.appendChild(favicon);
      }
      favicon.href = settings.favicon_url;
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `${siteBaseUrl}${path}`;

    const oldJsonLd = document.getElementById('portfolio-jsonld');
    oldJsonLd?.remove();
    if (!path.startsWith('/admin')) {
      const script = document.createElement('script');
      script.id = 'portfolio-jsonld';
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: settings.my_name,
        url: siteBaseUrl,
        email: settings.email ? `mailto:${settings.email}` : undefined,
        jobTitle: isId ? settings.job_title_id : settings.job_title_en,
        address: settings.location ? { '@type': 'PostalAddress', addressLocality: settings.location } : undefined,
        sameAs: [
          settings.social_instagram || settings.instagram,
          settings.social_linkedin || settings.linkedin,
          settings.social_github || settings.github,
          settings.social_behance || settings.behance,
          settings.social_dribbble || settings.dribbble,
        ].filter(Boolean),
      });
      document.head.appendChild(script);
    }
  }, [currentPath, language, projects, seo, settings]);

  return null;
};
