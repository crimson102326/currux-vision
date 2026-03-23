import {defineArrayMember, defineField, defineType} from 'sanity'

export const contactPageInitialValue = {
  address: '520 Post Oak Boulevard, Suite 260 Houston TX 77027',
  phone: '+1-713-955-6185',
  email: 'admin@curruxvision.com',
  socialLinks: [
    {platform: 'facebook', url: '#'},
    {platform: 'twitter', url: '#'},
    {platform: 'youtube', url: '#'},
    {platform: 'linkedin', url: '#'},
  ],
}

const contactPageType = defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Background'},
    {name: 'details', title: 'Contact Details'},
    {name: 'social', title: 'Social Links'},
  ],
  fields: [
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'imageWithAlt',
      group: 'hero',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'address',
      type: 'string',
      group: 'details',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phone',
      type: 'string',
      group: 'details',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      group: 'details',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      group: 'social',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              type: 'string',
              options: {
                list: [
                  {title: 'Facebook', value: 'facebook'},
                  {title: 'Twitter', value: 'twitter'},
                  {title: 'YouTube', value: 'youtube'},
                  {title: 'LinkedIn', value: 'linkedin'},
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'url',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: 'platform',
              subtitle: 'url',
            },
          },
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  initialValue: contactPageInitialValue,
  preview: {
    prepare() {
      return {
        title: 'Contact Page',
      }
    },
  },
})

export const contactPageSchemaTypes = [contactPageType]
