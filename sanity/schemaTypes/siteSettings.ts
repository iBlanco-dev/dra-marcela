import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";

/** Documento único (singleton) com _id fixo "siteSettings". */
export const SITE_SETTINGS_ID = "siteSettings";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configurações do site",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "clinic", title: "Clínica e contato", default: true },
    { name: "texts", title: "Textos do rodapé" },
    { name: "images", title: "Imagens" },
  ],
  fields: [
    defineField({
      name: "clinicName",
      title: "Nome da clínica",
      type: "string",
      group: "clinic",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "clinicUrl",
      title: "Site da clínica",
      type: "url",
      group: "clinic",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp (só números, com DDI e DDD)",
      type: "string",
      group: "clinic",
      description: "Ex.: 5519999662334. Usado em todos os botões “Agendar pelo WhatsApp”.",
      validation: (rule) =>
        rule.required().regex(/^\d{12,13}$/, { name: "número com DDI e DDD, só dígitos" }),
    }),
    defineField({
      name: "phone",
      title: "Telefone (como exibido)",
      type: "string",
      group: "clinic",
      description: "Ex.: (19) 99966-2334",
    }),
    defineField({
      name: "phoneE164",
      title: "Telefone (formato internacional)",
      type: "string",
      group: "clinic",
      description: "Ex.: +5519999662334. Usado nos dados para o Google.",
      validation: (rule) => rule.regex(/^\+\d{12,13}$/, { name: "+DDI DDD número" }),
    }),
    defineField({
      name: "address",
      title: "Endereço",
      type: "object",
      group: "clinic",
      fields: [
        defineField({ name: "street", title: "Rua e número", type: "string" }),
        defineField({ name: "district", title: "Bairro", type: "string" }),
        defineField({ name: "city", title: "Cidade", type: "string" }),
        defineField({ name: "state", title: "Estado (UF)", type: "string" }),
        defineField({ name: "zip", title: "CEP", type: "string" }),
        defineField({ name: "country", title: "País (código)", type: "string", initialValue: "BR" }),
        defineField({
          name: "geo",
          title: "Localização no mapa",
          type: "geopoint",
          description: "Opcional. Latitude/longitude da clínica (melhora o resultado no Google Maps).",
        }),
      ],
    }),
    defineField({
      name: "instagram",
      title: "Instagram (usuário, sem @)",
      type: "string",
      group: "clinic",
    }),
    defineField({
      name: "instagramUrl",
      title: "Link do Instagram",
      type: "url",
      group: "clinic",
    }),
    defineField({
      name: "mapEmbedUrl",
      title: "Link do mapa incorporado",
      type: "url",
      group: "clinic",
      description: "Endereço do Google Maps usado no mapa da página de agendamento.",
    }),
    defineField({
      name: "footerTagline",
      title: "Frase do rodapé",
      type: "text",
      rows: 2,
      group: "texts",
    }),
    defineField({
      name: "disclaimer",
      title: "Aviso médico",
      type: "text",
      rows: 4,
      group: "texts",
      description: "Aviso exibido no rodapé e nos artigos (conteúdo informativo, não substitui consulta).",
    }),
    defineField({
      name: "logo",
      title: "Logo da clínica",
      type: "imageWithAlt",
      group: "images",
    }),
    defineField({
      name: "defaultOgImage",
      title: "Imagem padrão de compartilhamento",
      type: "imageWithAlt",
      group: "images",
      description: "Usada quando uma página não tem imagem própria. Tamanho ideal: 1200 × 630 px.",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Configurações do site" }),
  },
});
