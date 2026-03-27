import {defineArrayMember, defineField, defineType} from 'sanity'

export const technicalResourcesPageInitialValue = {
  hero: {
    title: 'Technical Resources',
    description:
      'Access installation guides, configuration manuals, and technical support documentation.',
  },
  categories: [
    {
      title: 'Installation Guides',
      description: 'Step-by-step guides for deploying Currux Vision systems.',
    },
    {
      title: 'Configuration Manuals',
      description: 'Detailed configuration and setup documentation.',
    },
  ],
}

const technicalResourcesPageType = defineType({
  name: 'technicalResourcesPage',
  title: 'Technical Resources',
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
  initialValue: technicalResourcesPageInitialValue,
  preview: {
    prepare() {
      return {
        title: 'Technical Resources',
      }
    },
  },
})

export const technicalResourcesPageSchemaTypes = [technicalResourcesPageType]
