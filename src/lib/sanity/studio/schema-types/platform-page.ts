import {defineArrayMember, defineField, defineType} from 'sanity'

export const platformPageInitialValue = {
  hero: {
    title: 'Expand the Value of Your Existing Deployment',
    description:
      'Explore advanced capabilities that extend the power of Currux Vision — from real-time monitoring dashboards to predictive analytics and seamless third-party integrations.',
  },
  featureCards: [
    {
      title: 'The Cloud Platform',
      description:
        'A centralized, cloud-based management hub providing real-time system monitoring, remote configuration, and data analytics across all deployed intersections.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Virtual Traffic Monitoring Center (VTMC)',
      description:
        'A web-based command center enabling agencies to monitor live intersection feeds, manage alerts, and oversee traffic operations from any location.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'VTMC Data Module',
      description:
        'An integrated analytics layer within the VTMC that aggregates, visualizes, and exports intersection performance data for informed decision-making.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Advanced Detection Zones',
      description:
        'Configurable AI-powered detection areas that go beyond standard stop-bar detection, enabling precise vehicle, pedestrian, and cyclist tracking across complex intersection geometries.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'NTCIP-Based Optimized Signal Timing Recommendations',
      description:
        'Leverages real-time traffic data and NTCIP standards to generate dynamic signal timing plans, reducing delays and improving intersection throughput.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Automatically Generated Reports',
      description:
        'Scheduled and on-demand reporting that delivers key performance metrics, event summaries, and trend analysis directly to stakeholders without manual effort.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Red Extension',
      description:
        'An intelligent safety feature that extends the red phase when vehicles are detected approaching at unsafe speeds, reducing the risk of red-light violations and collisions.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
    {
      title: 'Text or Email Event Detection Notifications',
      description:
        'Instant alerts delivered via text or email when critical traffic events are detected, keeping operators informed and enabling rapid response.',
      buttonLabel: 'Learn More',
      buttonHref: '#',
    },
  ],
  modulesSection: {
    title: 'Additional, Optional Modules',
    subtitle:
      'Advanced Capabilities for Deeper Insight — Extend Your Deployment with Specialized Tools for Analytics, AI, and Connected Infrastructure.',
  },
  moduleCards: [
    {
      title: 'Advanced Traffic Analytics Report',
      description:
        'Comprehensive traffic flow analysis with detailed metrics and trend reporting.',
    },
    {
      title: 'Safety Analytics & Near-Miss',
      description:
        'Automated detection and analysis of near-miss events and safety-critical incidents.',
    },
    {
      title: 'Adaptive / Signal Timing Optimization',
      description:
        'Real-time signal timing adjustments based on current traffic demand patterns.',
    },
    {
      title: 'Adaptive Pedestrian',
      description:
        'Dynamic pedestrian phase management responding to real-time pedestrian activity.',
    },
    {
      title: 'Sophia AI',
      description:
        'Advanced AI engine delivering predictive insights and autonomous traffic optimization.',
    },
    {
      title: 'Sophia AI Smart Reports',
      description:
        'AI-generated analytical reports with actionable recommendations and trend forecasts.',
    },
    {
      title: 'Enhanced Real-Time Notifications',
      description:
        'Priority-based alerting system with customizable thresholds and escalation workflows.',
    },
    {
      title: 'Video Recording & Remote Cabinet Monitoring',
      description:
        'Continuous video capture with remote access to cabinet diagnostics and status.',
    },
    {
      title: 'Garage Occupancy Monitoring',
      description:
        'Real-time parking occupancy tracking for garages and structured parking facilities.',
    },
    {
      title: 'IO Relay Activation',
      description:
        'Programmable relay triggers for external device control based on detection events.',
    },
    {
      title: 'RSU / Connected Vehicles',
      description:
        'Roadside unit integration enabling V2X communication with connected vehicles.',
    },
    {
      title: 'Train Detection & Actuation',
      description:
        'Automated train detection with signal preemption and crossing actuation support.',
    },
  ],
  additionalFeatureCards: [
    {
      title: 'Adaptive Signal Coordination',
      description:
        'Currux Vision enables real-time corridor-level signal coordination, dynamically adjusting timing plans based on actual traffic conditions. Reduce stops, minimize delays, and improve traffic flow across entire corridors.',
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
  ],
  trainingSection: {
    title: 'Training & Configuration Resources',
    subtitle:
      'Field-Focused Training for Agencies. Access materials designed to help engineers and technicians deploy and configure the system effectively.',
    videoIds: ['oN1UgbBmz1s', 'cEP2HBTjX1I', '_eU-wOzuQRM'],
  },
}

const platformPageType = defineType({
  name: 'platformPage',
  title: 'Platform Page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'features', title: 'Feature Cards'},
    {name: 'modules', title: 'Modules'},
    {name: 'additionalFeatures', title: 'Additional Features'},
    {name: 'training', title: 'Training'},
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
      name: 'featureCards',
      title: 'Feature Cards',
      type: 'array',
      group: 'features',
      of: [defineArrayMember({type: 'featureCard'})],
      validation: (Rule) => Rule.required().min(8).max(8),
    }),
    defineField({
      name: 'modulesSection',
      title: 'Modules Section',
      type: 'object',
      group: 'modules',
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'subtitle',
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
      name: 'moduleCards',
      title: 'Module Cards',
      type: 'array',
      group: 'modules',
      of: [defineArrayMember({type: 'solutionCard'})],
      validation: (Rule) => Rule.required().min(12).max(12),
    }),
    defineField({
      name: 'additionalFeatureCards',
      title: 'Additional Feature Cards',
      type: 'array',
      group: 'additionalFeatures',
      of: [defineArrayMember({type: 'featureCard'})],
      validation: (Rule) => Rule.required().min(2).max(2),
    }),
    defineField({
      name: 'trainingSection',
      title: 'Training Section',
      type: 'object',
      group: 'training',
      fields: [
        defineField({
          name: 'title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'subtitle',
          type: 'text',
          rows: 4,
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'videoIds',
          title: 'YouTube Video IDs',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
          validation: (Rule) => Rule.required().min(1),
        }),
      ],
    }),
  ],
  initialValue: platformPageInitialValue,
  preview: {
    prepare() {
      return {
        title: 'Platform Page',
      }
    },
  },
})

export const platformPageSchemaTypes = [platformPageType]
