import { applications, getApplication } from "@/lib/data/applications";
import { getFamily, productFamilies } from "@/lib/data/families";
import { resourceBySlug, resources } from "@/lib/data/resources";
import { serviceBySlug, services } from "@/lib/data/services";
import type { KnowledgeProvider } from "./types";

/**
 * MOCK KNOWLEDGE PROVIDER
 *
 * Serves editorial content from local modules. A CMS-backed implementation
 * (Sanity, Contentful, a headless WordPress) can replace this without
 * touching page components.
 */
export const mockKnowledgeProvider: KnowledgeProvider = {
  id: "mock-knowledge",

  async listFamilies() {
    return productFamilies;
  },
  async getFamily(slug) {
    return getFamily(slug) ?? null;
  },
  async listApplications() {
    return applications;
  },
  async getApplication(slug) {
    return getApplication(slug) ?? null;
  },
  async listServices() {
    return services;
  },
  async getService(slug) {
    return serviceBySlug.get(slug) ?? null;
  },
  async listResources() {
    return resources;
  },
  async getResource(slug) {
    return resourceBySlug.get(slug) ?? null;
  },
};
