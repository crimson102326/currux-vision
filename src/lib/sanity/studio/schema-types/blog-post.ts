import {defineArrayMember, defineField, defineType} from 'sanity'

const portableTextImageType = defineType({
  name: 'portableTextImage',
  title: 'Portable Text Image',
  type: 'image',
  options: {
    hotspot: true,
  },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'alt',
      media: 'asset',
    },
    prepare: ({media, title}) => ({
      title: title || 'Image',
      media,
    }),
  },
})

const blockContentType = defineType({
  name: 'blockContent',
  title: 'Block Content',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'H2', value: 'h2'},
        {title: 'H3', value: 'h3'},
        {title: 'H4', value: 'h4'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullet', value: 'bullet'},
        {title: 'Number', value: 'number'},
      ],
      marks: {
        decorators: [
          {title: 'Bold', value: 'strong'},
          {title: 'Italic', value: 'em'},
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL',
                type: 'url',
                validation: (Rule) =>
                  Rule.required().uri({
                    allowRelative: false,
                    scheme: ['http', 'https', 'mailto', 'tel'],
                  }),
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: 'portableTextImage',
    }),
  ],
})

const blogPostType = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'postKind',
      title: 'Post kind',
      type: 'string',
      options: {
        list: [
          {title: 'Article', value: 'article'},
          {title: 'External link', value: 'external'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'published',
      type: 'boolean',
      initialValue: false,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL',
      type: 'url',
      hidden: ({document}) => document?.postKind !== 'external',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (context.document?.postKind !== 'external') {
            return true
          }

          if (typeof value !== 'string' || value.trim().length === 0) {
            return 'External posts must include an external URL.'
          }

          return true
        }),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      hidden: ({document}) => document?.postKind !== 'article',
      options: {
        source: 'title',
        slugify: (input: string) =>
          input
            .toLowerCase()
            .trim()
            .replace(/['’]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 96),
      },
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (context.document?.postKind !== 'article') {
            return true
          }

          if (!value?.current) {
            return 'Article posts must include a slug.'
          }

          return true
        }),
    }),
    defineField({
      name: 'excerpt',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'imageWithAlt',
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
      hidden: ({document}) => document?.postKind !== 'article',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          if (context.document?.postKind !== 'article') {
            return true
          }

          if (!Array.isArray(value) || value.length === 0) {
            return 'Article posts must include body content.'
          }

          return true
        }),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      kind: 'postKind',
      published: 'published',
      media: 'coverImage',
    },
    prepare: ({kind, media, published, subtitle, title}) => {
      const status = [
        kind === 'external' ? 'External' : 'Article',
        published ? 'Published' : 'Unpublished',
      ]
      const dateLabel = typeof subtitle === 'string' && subtitle ? subtitle : 'No publish date'

      return {
        title,
        subtitle: `${status.join(' | ')} | ${dateLabel}`,
        media,
      }
    },
  },
})

export const blogPostSchemaTypes = [portableTextImageType, blockContentType, blogPostType]
