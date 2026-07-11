import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

export interface SeoMetaTags {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  locale?: string;
  siteName?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
}

/**
 * خدمة SEO
 * تدير meta tags و structured data لتحسين ظهور الموقع في محركات البحث
 */
@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly defaultMeta: SeoMetaTags = {
    title: 'منصة المقارنات التقنية',
    description: 'منصة عربية شاملة لمقارنة المنتجات التقنية ومراجعتها',
    keywords: 'مقارنة منتجات, مراجعات تقنية, أجهزة إلكترونية, حواسيب, هواتف ذكية',
    author: 'فريق المنصة التقنية',
    siteName: 'منصة المقارنات التقنية',
    type: 'website',
    locale: 'ar_SA',
  };

  constructor() {
    if (this.isBrowser) {
      this.setupRouteListener();
    }
    // تعيين meta tags افتراضية
    this.updateMetaTags(this.defaultMeta);
  }

  /**
   * تحديث جميع meta tags
   */
  updateMetaTags(tags: SeoMetaTags): void {
    const mergedTags = { ...this.defaultMeta, ...tags };

    // تحديث العنوان
    if (mergedTags.title) {
      this.title.setTitle(mergedTags.title);
    }

    // Meta tags أساسية
    this.updateTag('description', mergedTags.description);
    this.updateTag('keywords', mergedTags.keywords);
    this.updateTag('author', mergedTags.author);

    // Open Graph tags
    this.updateTag('og:title', mergedTags.title, 'property');
    this.updateTag('og:description', mergedTags.description, 'property');
    this.updateTag('og:type', mergedTags.type, 'property');
    this.updateTag('og:url', mergedTags.url || this.getCurrentUrl(), 'property');
    this.updateTag('og:image', mergedTags.image, 'property');
    this.updateTag('og:site_name', mergedTags.siteName, 'property');
    this.updateTag('og:locale', mergedTags.locale, 'property');

    // Twitter Card tags
    this.updateTag('twitter:card', 'summary_large_image');
    this.updateTag('twitter:title', mergedTags.title);
    this.updateTag('twitter:description', mergedTags.description);
    this.updateTag('twitter:image', mergedTags.image);

    // Article-specific tags
    if (mergedTags.type === 'article') {
      this.updateTag('article:published_time', mergedTags.publishedTime, 'property');
      this.updateTag('article:modified_time', mergedTags.modifiedTime, 'property');
      this.updateTag('article:section', mergedTags.section, 'property');
      
      if (mergedTags.tags) {
        this.meta.removeTag('property="article:tag"');
        mergedTags.tags.forEach(tag => {
          this.meta.addTag({ property: 'article:tag', content: tag });
        });
      }
    }

    // Canonical URL
    if (this.isBrowser) {
      this.updateCanonicalUrl(mergedTags.url);
    }
  }

  /**
   * إضافة structured data (JSON-LD)
   */
  addStructuredData(data: Record<string, unknown>): void {
    if (!this.isBrowser) return;

    // إزالة أي structured data سابق
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
  }

  /**
   * إنشاء structured data لمنتج
   */
  createProductStructuredData(product: {
    name: string;
    description: string;
    image: string;
    brand: string;
    price: number;
    rating?: number;
    reviewCount?: number;
  }): void {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.image,
      brand: {
        '@type': 'Brand',
        name: product.brand,
      },
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: 'SAR',
        availability: 'https://schema.org/InStock',
      },
    };

    if (product.rating && product.reviewCount) {
      Object.assign(structuredData, {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: product.rating,
          reviewCount: product.reviewCount,
        },
      });
    }

    this.addStructuredData(structuredData);
  }

  /**
   * إنشاء structured data لمقال
   */
  createArticleStructuredData(article: {
    title: string;
    description: string;
    image: string;
    author: string;
    publishedDate: Date;
    modifiedDate?: Date;
  }): void {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.description,
      image: article.image,
      author: {
        '@type': 'Person',
        name: article.author,
      },
      datePublished: article.publishedDate.toISOString(),
      dateModified: (article.modifiedDate || article.publishedDate).toISOString(),
    };

    this.addStructuredData(structuredData);
  }

  /**
   * إنشاء breadcrumb structured data
   */
  createBreadcrumbStructuredData(items: Array<{ name: string; url: string }>): void {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    };

    this.addStructuredData(structuredData);
  }

  /**
   * تحديث tag واحد
   */
  private updateTag(name: string, content: string | undefined, attribute: 'name' | 'property' = 'name'): void {
    if (!content) return;

    const selector = `${attribute}="${name}"`;
    if (this.meta.getTag(selector)) {
      this.meta.updateTag({ [attribute]: name, content });
    } else {
      this.meta.addTag({ [attribute]: name, content });
    }
  }

  /**
   * تحديث canonical URL
   */
  private updateCanonicalUrl(url?: string): void {
    const canonicalUrl = url || this.getCurrentUrl();
    let link: HTMLLinkElement | null = document.querySelector('link[rel="canonical"]');
    
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    
    link.setAttribute('href', canonicalUrl);
  }

  /**
   * الحصول على URL الحالي
   */
  private getCurrentUrl(): string {
    if (!this.isBrowser) return '';
    return window.location.href;
  }

  /**
   * الاستماع لتغييرات المسار لتحديث meta tags
   */
  private setupRouteListener(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // يمكن إضافة منطق تلقائي لتحديث meta tags حسب المسار
      });
  }

  /**
   * إعادة تعيين meta tags للقيم الافتراضية
   */
  resetMetaTags(): void {
    this.updateMetaTags(this.defaultMeta);
  }
}
