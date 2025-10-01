import { defineDocumentType, makeSource } from "contentlayer/source-files"
import readingTime from "reading-time"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"

export const Material = defineDocumentType(() => ({
  name: "Material",
  filePathPattern: `**/*.mdx`,
  contentType: "mdx",
  fields: {
    title: {
      type: "string",
      required: true,
    },
    category: {
      type: "enum",
      options: ["Struktur Atom", "Sistem Periodik Unsur"],
      required: true,
    },
    excerpt: {
      type: "string",
      required: true,
    },
    coverImage: {
      type: "string",
      required: true,
    },
    coverAlt: {
      type: "string",
      required: false,
    },
    publishedAt: {
      type: "date",
      required: true,
    },
    tags: {
      type: "list",
      of: { type: "string" },
      required: true,
    },
    authorName: {
      type: "string",
      default: "Nurul Adinda Shalsabila",
    },
    downloadFiles: {
      type: "list",
      of: { type: "json" },
      required: false,
    },
  },
  computedFields: {
    slug: {
      type: "string",
      resolve: (doc) => doc._raw.flattenedPath,
    },
    readingTime: {
      type: "number",
      resolve: (doc) => Math.ceil(readingTime(doc.body.raw).minutes),
    },
    url: {
      type: "string",
      resolve: (doc) => `/materi/${doc._raw.flattenedPath}`,
    },
  },
}))

export default makeSource({
  contentDirPath: "content",
  documentTypes: [Material],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: "github-dark",
          onVisitLine(node: any) {
            if (node.children.length === 0) {
              node.children = [{ type: "text", value: " " }]
            }
          },
          onVisitHighlightedLine(node: any) {
            if (!node.properties.className) {
              node.properties.className = []
            }
            node.properties.className.push("line--highlighted")
          },
          onVisitHighlightedWord(node: any) {
            node.properties.className = ["word--highlighted"]
          },
        },
      ],
      [
        rehypeAutolinkHeadings,
        {
          properties: {
            className: ["anchor"],
          },
        },
      ],
    ],
  },
})
