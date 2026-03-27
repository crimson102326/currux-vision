import {defineArrayMember, defineField, defineType} from 'sanity'

export const salesPortalPageInitialValue = {
  hero: {
    title: 'Sales Portal',
    description:
      'Access product documentation, sales materials, and distributor resources.',
  },
  categories: [
    {
      title: 'Product Documentation',
      description: 'Technical specs, datasheets, and product guides.',
    },
    {
      title: 'Sales Materials',
      description: 'Presentations, brochures, and marketing collateral.',
    },
  ],
}

const salesPortalPageType = defineType({
  name: 'salesPortalPage',
  title: 'Sales Portal',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'categories', title: 'Categories'},
  ],
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'description',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'categories',
      type: 'array',
      group: 'categories',
      of: [defineArrayMember({type: 'resourceCategory'})],
    }),
  ],
  initialValue: salesPortalPageInitialValue,
  preview: {
    prepare() {
      return {
        title: 'Sales Portal',
      }
    },
  },
})

export const salesPortalPageSchemaTypes = [salesPortalPageType]
