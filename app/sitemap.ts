export const dynamic = "force-static"

import type { MetadataRoute } from "next"
import { insights } from "@/lib/b2b-insights"

/**
 * Dates of material changes to each public page (content, canonical, structured
 * data, or links), verified against Git history on 2026-11-17.
 * Keep these dates stable across builds. Update the relevant entry only when
 * the published page materially changes, not merely when deploying.
 */
const lastSignificantUpdate = {
  home: "2026-11-30", // AI integration service card
  businessAutomation: "2026-11-29",
  businessSystems: "2026-11-29",
  sportsDx: "2026-11-12", // canonical domain and linked content updated
  aiDevelopment: "2026-11-30", // Area copy and partner delivery model
  aiAppDevelopment: "2026-11-30", // Existing app/SaaS integration as primary scope
  aiVideoAnalysis: "2026-11-30", // Pose API vs service, AI coaching, latency/cost
  aiImageRecognition: "2026-11-30", // Classification/report flow, field photo validation
  mvpDevelopment: "2026-11-29", // Specialist page launched
  aiQualityEvaluation: "2026-11-29", // evaluation guide, no review offer
  growthWeb: "2026-11-23", // Cyber Knock Growth Web service LP launched
  caseStudy: "2026-11-30", // Processing design, billing, cost and reuse sections
  security: "2026-11-12", // canonical domain updated
  privacy: "2026-11-23", // Growth Web LP and demo data handling disclosure added
} as const

// Material CTA and decision-guide revisions, not the date of a routine deploy.
const insightLastSignificantUpdate: Record<string, string> = {
  "ai-development-outsourcing-guide": "2026-11-29",
  "ai-poc-process-evaluation": "2026-11-29",
  "ai-video-analysis-poc-cost": "2026-11-29",
  "ai-video-analysis-development-request": "2026-11-30",
  "excel-systemization-cost": "2026-11-29",
  "business-automation-cost": "2026-11-29",
  "order-entry-automation": "2026-11-29",
  "ai-adoption-cost": "2026-11-29",
  "ai-app-development-cost": "2026-11-29",
  "image-recognition-ai-development-cost": "2026-11-29",
  "mvp-development-cost": "2026-11-29",
  "existing-app-ai-integration": "2026-11-30",
  "ai-app-running-cost": "2026-11-30",
  "mvp-scope-validation": "2026-11-29",
  "ai-app-subscription-design": "2026-11-30",
  "image-ai-evaluation-data": "2026-11-30",
  "ai-coaching-app-development": "2026-11-30",
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://cyberknock.jp"
  return [
    {
      url: baseUrl,
      lastModified: new Date(lastSignificantUpdate.home),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/services/business-automation`,
      lastModified: new Date(lastSignificantUpdate.businessAutomation),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/business-systems`,
      lastModified: new Date(lastSignificantUpdate.businessSystems),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/sports-dx`,
      lastModified: new Date(lastSignificantUpdate.sportsDx),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-development`,
      lastModified: new Date(lastSignificantUpdate.aiDevelopment),
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/ai-development/ai-app-development`,
      lastModified: new Date(lastSignificantUpdate.aiAppDevelopment),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-development/video-analysis`,
      lastModified: new Date(lastSignificantUpdate.aiVideoAnalysis),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-development/image-recognition`,
      lastModified: new Date(lastSignificantUpdate.aiImageRecognition),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-development/mvp-development`,
      lastModified: new Date(lastSignificantUpdate.mvpDevelopment),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-development/ai-quality-evaluation`,
      lastModified: new Date(lastSignificantUpdate.aiQualityEvaluation),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/growth-web`,
      lastModified: new Date(lastSignificantUpdate.growthWeb),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...insights.map(({ slug }) => ({
      url: `${baseUrl}/insights/${slug}`,
      lastModified: insightLastSignificantUpdate[slug] ? new Date(insightLastSignificantUpdate[slug]) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.68,
    })),
    {
      url: `${baseUrl}/demos/ai-sports-trainer`,
      lastModified: new Date("2026-11-12"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cases/ai-sports-trainer`,
      lastModified: new Date(lastSignificantUpdate.caseStudy),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/security`,
      lastModified: new Date(lastSignificantUpdate.security),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(lastSignificantUpdate.privacy),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]
}
