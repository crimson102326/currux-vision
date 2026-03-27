import {defineField, defineType} from 'sanity'

export const blogPageInitialValue = {
  hero: {
    title: 'Blog',
    description: 'Insights and updates from Currux Vision.',
  },
}

const blogPageType = defineType({
  name: 'blogPage',
  title: 'Blog Page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'description',
          type: 'string',
        }),
      ],
    }),
  ],
})

export const blogPageSchemaTypes = [blogPageType]
