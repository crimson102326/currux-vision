import {defineArrayMember, defineField, defineType} from 'sanity'

const resourceCardType = defineType({
  name: 'resourceCard',
  title: 'Resource Card',
  type: 'object',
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
    defineField({
      name: 'linkUrl',
      title: 'Link URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'linkText',
      title: 'Link Text',
      type: 'string',
      initialValue: 'View Document',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'thumbnail',
      type: 'imageWithAlt',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'thumbnail',
    },
  },
})

const resourceCategoryType = defineType({
  name: 'resourceCategory',
  title: 'Resource Category',
  type: 'object',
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
    }),
    defineField({
      name: 'resources',
      type: 'array',
      of: [defineArrayMember({type: 'resourceCard'})],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

export const portalSharedSchemaTypes = [resourceCardType, resourceCategoryType]
