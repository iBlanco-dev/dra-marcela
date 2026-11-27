import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Autora / revisora",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "name",
      title: "Nome",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "crm",
      title: "CRM",
      type: "string",
      description: "Ex.: CRM-SP 121036. Exibido junto ao nome (exigência do CFM).",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "jobTitle",
      title: "Cargo",
      type: "string",
      description: "Ex.: Médica. Não use “especialista” sem RQE (Resolução CFM 2.336/2023).",
    }),
    defineField({
      name: "credentials",
      title: "Formação complementar",
      type: "array",
      description: "Pós-graduações e cursos, um por item.",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "bio",
      title: "Mini biografia",
      type: "text",
      rows: 3,
      description: "Texto curto exibido no quadro de autoria/revisão dos artigos.",
    }),
    defineField({
      name: "photo",
      title: "Foto",
      type: "imageWithAlt",
    }),
    defineField({
      name: "alumniOf",
      title: "Faculdade de Medicina",
      type: "string",
    }),
    defineField({
      name: "graduationYear",
      title: "Ano de formatura",
      type: "number",
      validation: (rule) => rule.integer().min(1950).max(2100),
    }),
    defineField({
      name: "sameAs",
      title: "Perfis oficiais",
      type: "array",
      description: "Links de perfis públicos (Instagram, Doctoralia, Lattes…). Ajudam o Google a identificar a médica.",
      of: [defineArrayMember({ type: "url" })],
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "crm", media: "photo" },
  },
});
