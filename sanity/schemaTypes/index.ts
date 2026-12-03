import type { SchemaTypeDefinition } from "sanity";
import { area } from "./area";
import { article } from "./article";
import { author } from "./author";
import { blockContent } from "./blockContent";
import { cluster } from "./cluster";
import { articleSection, faqItem, imageWithAlt, referenceItem, seo } from "./objects";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documentos
  article,
  area,
  cluster,
  author,
  siteSettings,
  // Objetos
  blockContent,
  articleSection,
  seo,
  imageWithAlt,
  faqItem,
  referenceItem,
];
