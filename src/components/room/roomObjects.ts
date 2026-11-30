
export type RoomObject = {
  id: string
  label: string
  category: string
  title: string
  description: string
  details: string[]
}

export const roomObjects: RoomObject[] = [
  {
    id: 'workstation',
    label: 'Workstation',
    category: 'BUILD',
    title: 'Engineering Projects',
    description:
      'The place where infrastructure, automation and engineering experiments come together.',
    details: [
      'Cloud infrastructure',
      'CI/CD automation',
      'Containerised applications',
    ],
  },
  {
    id: 'server-rack',
    label: 'Server Rack',
    category: 'INFRASTRUCTURE',
    title: 'Cloud & Infrastructure',
    description:
      'Explore infrastructure deployments, cloud environments and systems engineering.',
    details: ['AWS, Azure, GCP and OCI', 'Terraform', 'Linux, Docker and Nomad'],
  },
  {
    id: 'whiteboard',
    label: 'Architecture Board',
    category: 'DESIGN',
    title: 'Architecture & Decisions',
    description:
      'Explore system architecture, technical trade-offs and engineering decisions.',
    details: [
      'Cloud architecture',
      'Security architecture',
      'Reliability engineering',
    ],
  },
  {
    id: 'notebook',
    label: 'Research Notebook',
    category: 'ABOUT',
    title: 'Engineering Philosophy',
    description:
      'Learn about my approach to building, breaking, understanding and improving systems.',
    details: [
      'Continuous learning',
      'Hands-on experimentation',
      'Evidence-driven engineering',
    ],
  },
  {
    id: 'archive',
    label: 'Archive Cabinet',
    category: 'CREDENTIALS',
    title: 'Experience & Credentials',
    description:
      'A collection of professional experience, education and verified certifications.',
    details: ['Curriculum Vitae', 'Certifications', 'Education'],
  },
  {
    id: 'monitor',
    label: 'Observation Monitor',
    category: 'OPERATE',
    title: 'Monitoring & Demonstrations',
    description:
      'Explore demonstrations of monitoring, deployment behaviour and operational workflows.',
    details: [
      'Traffic anomaly simulation',
      'Deployment demonstrations',
      'Operational experiments',
    ],
  },
]
