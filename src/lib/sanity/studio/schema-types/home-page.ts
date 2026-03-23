import {defineArrayMember, defineField, defineType} from 'sanity'

const imageWithAltType = defineType({
  name: 'imageWithAlt',
  title: 'Image',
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
})

const valueCardType = defineType({
  name: 'valueCard',
  title: 'Value Card',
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
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})

const solutionCardType = defineType({
  name: 'solutionCard',
  title: 'Solution Card',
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
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})

const featureCardType = defineType({
  name: 'featureCard',
  title: 'Feature Card',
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
      rows: 5,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'buttonLabel',
      type: 'string',
      initialValue: 'Learn More',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'buttonHref',
      title: 'Button link',
      type: 'string',
      initialValue: '#',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      type: 'imageWithAlt',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})

export const homePageInitialValue = {
  hero: {
    title: 'Upgrade Your Intersection,',
    subtitle: 'Not Your Infrastructure',
    description:
      'Vision-Based Multimodal Detection — Seamlessly Integrates with Any Existing or New Cameras and Controllers.',
  },
  valueCards: [
    {
      title: 'Native Integration',
      description:
        'Seamless integration with existing controller and cabinet infrastructure, including SDLC, I/O Relay, and TSI, and compatibility with analog and IP cameras.',
    },
    {
      title: 'Reliable Detection & Actuation',
      description:
        'Extremely precise detection and signal actuation for vehicles, pedestrians, and bicyclists.',
    },
    {
      title: 'Responsive Support',
      description:
        'Support beyond deployment. Fast technical support from installation and configuration through troubleshooting and training.',
    },
  ],
  ctaSection: {
    headline:
      'Compact, robust, and fully plug-and-play, designed to fit seamlessly into any traffic cabinet',
    buttonLabel: 'Learn More',
    buttonHref: '#',
  },
  trainingSection: {
    videoIds: ['oN1UgbBmz1s', 'cEP2HBTjX1I', '_eU-wOzuQRM'],
  },
  fieldSection: {
    title: 'Proven in the Field',
    subtitle:
      'Success stories highlighting integration with legacy infrastructure, system reliability and actionable analytics.',
  },
  solutionCards: [
    {
      title: 'Detection & Actuation for Standalone Intersections',
      description:
        'Operates fully offline—requiring only power, with no network, cloud, or internet connection. All data remains agency-owned and stored locally at the edge.',
    },
    {
      title: 'Passive Pedestrian Detection Without Push Buttons',
      description:
        'Automatically detect and call pedestrians in real time without requiring physical push-button interaction.',
    },
    {
      title: 'Safety Event Detection and Post-Event Analysis',
      description:
        'Capture and analyze red-light running, near-miss conflicts, wrong-way movements, and other safety-critical events using video event capture for actionable safety insights.',
    },
    {
      title: 'Adaptive Control for Single Intersections and Corridors',
      description:
        'Combines real-time AI-powered detection with historical traffic data to dynamically adjust signal timing every few seconds based on actual traffic conditions.',
    },
  ],
  featureCards: [
    {
      title: 'Why Currux Vision Outperforms Traditional and Modern Sensors',
      description:
        'Currux Vision moves beyond pixel-based motion cues by using AI models that track hundreds of object-level features—shape, texture, motion, and spatial consistency over time. The result is reliable detection across glare, low light, and challenging conditions, proven in real-world deployments.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Upgrade Legacy Cameras to Smart Detection',
      description:
        'Transform existing traffic cameras into intelligent detection systems. Currux Vision integrates seamlessly with legacy infrastructure, eliminating the need for costly full-system replacements while delivering modern AI-powered capabilities.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Reliable Detection in Harsh Weather',
      description:
        'Rain, fog, snow, or glare—Currux Vision maintains consistent detection accuracy where traditional sensors fail. Our AI models are trained on diverse real-world conditions to ensure reliable performance year-round.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Field-Focused Technical Training',
      description:
        'Our hands-on training programs equip traffic engineers and technicians with the skills to deploy, configure, and maintain Currux Vision systems. From installation to advanced troubleshooting, we ensure your team is fully prepared.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Adaptive Signal Coordination',
      description:
        'Currux Vision enables real-time corridor-level signal coordination, dynamically adjusting timing plans based on actual traffic conditions. Reduce stops, minimize delays, and improve traffic flow across entire corridors.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
  ],
}

const homePageType = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'values', title: 'Value Cards'},
    {name: 'cta', title: 'CTA'},
    {name: 'training', title: 'Training'},
    {name: 'field', title: 'Field Section'},
    {name: 'solutions', title: 'Solution Cards'},
    {name: 'features', title: 'Feature Cards'},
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
          name: 'subtitle',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'description',
          type: 'text',
          rows: 4,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'valueCards',
      title: 'Value Cards',
      type: 'array',
      group: 'values',
      of: [defineArrayMember({type: 'valueCard'})],
      validation: (Rule) => Rule.required().min(3).max(3),
    }),
    defineField({
      name: 'ctaSection',
      title: 'CTA Section',
      type: 'object',
      group: 'cta',
      fields: [
        defineField({
          name: 'headline',
          type: 'text',
          rows: 4,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'buttonLabel',
          type: 'string',
          initialValue: 'Learn More',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'buttonHref',
          title: 'Button link',
          type: 'string',
          initialValue: '#',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'image',
          type: 'imageWithAlt',
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'trainingSection',
      title: 'Training Section',
      type: 'object',
      group: 'training',
      fields: [
        defineField({
          name: 'videoIds',
          title: 'YouTube Video IDs',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (Rule) => Rule.required().min(1),
        }),
      ],
    }),
    defineField({
      name: 'fieldSection',
      title: 'Field Section',
      type: 'object',
      group: 'field',
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'subtitle',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'solutionCards',
      title: 'Solution Cards',
      type: 'array',
      group: 'solutions',
      of: [defineArrayMember({type: 'solutionCard'})],
      validation: (Rule) => Rule.required().min(4).max(4),
    }),
    defineField({
      name: 'featureCards',
      title: 'Feature Cards',
      type: 'array',
      group: 'features',
      of: [defineArrayMember({type: 'featureCard'})],
      validation: (Rule) => Rule.required().min(5).max(5),
    }),
  ],
  initialValue: homePageInitialValue,
  preview: {
    prepare() {
      return {
        title: 'Home Page',
      }
    },
  },
})

export const homePageSchemaTypes = [
  imageWithAltType,
  valueCardType,
  solutionCardType,
  featureCardType,
  homePageType,
]
