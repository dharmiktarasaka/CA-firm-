import React from 'react';
import { Helmet } from 'react-helmet-async';
import { businessDetails } from '../config/businessDetails';

export const SEO = ({ 
  title, 
  description, 
  path = '', 
  type = 'website',
  schema = null 
}) => {
  const siteUrl = 'https://www.maravjani.com'; // Placeholder canonical domain
  const canonicalUrl = `${siteUrl}${path}`;
  const fullTitle = `${title} | ${businessDetails.firmName}`;
  const defaultDesc = `${businessDetails.firmName} is a premium Chartered Accountant & Business Advisory firm in Ahmedabad, Gujarat. Google Rating 5.0/5 with 85+ verified reviews.`;
  const metaDesc = description || defaultDesc;

  // Default structured data for local business and rating
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${siteUrl}/#organization`,
    "name": businessDetails.firmName,
    "alternateName": "M A Ravjani & Co.",
    "url": siteUrl,
    "logo": `${siteUrl}/favicon.svg`,
    "image": `${siteUrl}/office-front.jpg`,
    "description": defaultDesc,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": businessDetails.contact.address,
      "addressLocality": "Ahmedabad",
      "addressRegion": "Gujarat",
      "postalCode": "380015",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 23.024874,
      "longitude": 72.544186
    },
    "telephone": businessDetails.contact.primaryPhone,
    "email": businessDetails.contact.email,
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "20:30"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": businessDetails.googleRating,
      "reviewCount": businessDetails.googleReviewsCount,
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={businessDetails.firmName} />
      <meta property="og:image" content={`${siteUrl}/favicon.svg`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={`${siteUrl}/favicon.svg`} />

      {/* Schema Injection */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};
export default SEO;
