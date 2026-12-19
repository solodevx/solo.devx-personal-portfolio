import { defineArrayMember, defineField, defineType } from "sanity";

export const CATEGORIES = ["Build", "Break", "AI", "Studio", "Notes", "Life"] as const;
export const COLORS = [
  { title: "Purple", value: "purple" },
  { title: "Blue", value: "blue" },
  { title: "Green", value: "green" },
  { title: "Yellow", value: "yellow" },
  { title: "Orange", value: "orange" },
  { title: "Red", value: "red" },
  { title: "Pink", value: "pink" },
  { title: "Black", value: "black" },
];

const picture = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Describe the picture (for screen readers)",
        type: "string",
      }),
      defineField({ name: "caption", title: "Caption", type: "string" }),
    ],
  });

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required().max(120),
    }),
    defineField({
      name: "slug",
      title: "Web address",
      description: "Click Generate. This becomes /blog/your-title",
      type: "slug",
      options: { source: "title", maxLength: 90 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      description: "One or two sentences shown on the blog cards",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(220),
    }),
    picture("mainImage", "Main picture"),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: [...CATEGORIES], layout: "radio", direction: "horizontal" },
      initialValue: "Build",
    }),
    defineField({
      name: "color",
      title: "Card colour",
      type: "string",
      options: { list: COLORS, layout: "radio", direction: "horizontal" },
      initialValue: "purple",
    }),
    defineField({
      name: "featured",
      title: "Show big at the top of the blog",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "original",
      title: "Also posted on (optional)",
      description:
        "Paste the LinkedIn or Medium link if this post is there too. Readers get a button to it.",
      type: "url",
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "body",
      title: "Article",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Small heading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Describe the picture", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
        defineArrayMember({
          name: "code",
          title: "Code",
          type: "object",
          fields: [
            defineField({ name: "language", type: "string", initialValue: "ts" }),
            defineField({ name: "code", type: "text", rows: 8 }),
          ],
          preview: {
            select: { title: "language" },
            prepare: ({ title }) => ({ title: `Code · ${title ?? ""}` }),
          },
        }),
      ],
    }),
  ],
  orderings: [
    { title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: { select: { title: "title", subtitle: "category", media: "mainImage" } },
});

export const schemaTypes = [post];