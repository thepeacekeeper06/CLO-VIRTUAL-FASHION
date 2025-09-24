import React from 'react';
import { Stage } from './types';
import { FileTextIcon, BarChartIcon, RulerIcon, ScissorsIcon, FilePenIcon, SplineIcon, ShirtIcon } from './components/Icons';

const STAKEHOLDER_ICONS = {
  BUYER: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/1.png?alt=media&token=a1b8dadb-034c-43d5-9993-fcc91d8f9218',
  QA_TEAM: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/2.png?alt=media&token=17028c2f-d608-456d-9158-ba7cbf0dfae4',
  SAMPLING_TEAM: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Untitled%20design%20(1).png?alt=media&token=a06b4c85-f2c3-4a90-94ad-1b600aed0c5c',
  SOURCING_TEAM: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/4.png?alt=media&token=bf25be45-d03c-42a1-b3b4-d6100c387edf',
  SUPPLIER: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/5.png?alt=media&token=fe6ec0f9-eee5-44f8-a47d-65098bdf6539',
  FINANCE_TEAM: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/6.png?alt=media&token=1304c2ba-b85b-48af-bf87-8396aea7ac38',
  PATTERN_MAKER: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/7.png?alt=media&token=5b956a0b-0db1-40b7-ad26-2ec6243f397b',
  SAMPLING_HEAD: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/8.png?alt=media&token=e84cbbdd-beb9-4d64-942b-4b013e0ebd08',
  MERCHANDISER: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Untitled%20design%20(2).png?alt=media&token=a8dca664-b5ba-4c8c-97b4-d4d9eff60a8e',
};

export const STAGES: Stage[] = [
  {
    id: 1,
    title: 'Tech Pack Review & Internal Handover',
    icon: React.createElement(FileTextIcon),
    description: 'Buyer shares specifications; factory reviews details for feasibility.',
    timeline: '1–3 days',
    story: [
      {
        id: '1-1',
        text: 'The buyer provides the tech pack containing garment details, Bill of Materials (BOM), measurements, and special instructions.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }, { name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%201%20Scene%201.mp4?alt=media&token=256468d2-916a-4e4d-a1ef-481eb8506eae',
      },
      {
        id: '1-2',
        text: 'The merchandising team reviews feasibility and clarifies missing details with the buyer.',
        stakeholders: [{ name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%201%20Scene%202.mp4?alt=media&token=291ebffd-b13d-4b13-a331-0c2ec17438d8',
      },
      {
        id: '1-3',
        text: 'An internal handover meeting aligns all departments on requirements.',
        stakeholders: [{ name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }, { name: 'Sampling Head', icon: STAKEHOLDER_ICONS.SAMPLING_HEAD }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%201%20Scene%203.mp4?alt=media&token=eace9cbd-457a-4408-916c-939847053850',
      },
    ],
  },
  {
    id: 2,
    title: 'Feasibility Study & Costing',
    icon: React.createElement(BarChartIcon),
    description: 'Assess production feasibility, material availability, and costing.',
    timeline: '3–7 days',
    story: [
      {
        id: '2-1',
        text: 'The BOM is analyzed for materials, trims, and special processes.',
        stakeholders: [{ name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }, { name: 'Sourcing Team', icon: STAKEHOLDER_ICONS.SOURCING_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%202%20scene%201.mp4?alt=media&token=a8581490-3efe-4bba-b341-2e5b23049dfc',
      },
      {
        id: '2-2',
        text: 'Costing teams estimate consumption, supplier lead times, and production costs.',
        stakeholders: [{ name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }, { name: 'Suppliers', icon: STAKEHOLDER_ICONS.SUPPLIER }, { name: 'Finance Team', icon: STAKEHOLDER_ICONS.FINANCE_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%202%20scene%202.mp4?alt=media&token=f753bacf-54da-4c18-8bd1-1ad89bc69ada',
      },
      {
        id: '2-3',
        text: 'The buyer reviews and approves or negotiates the cost sheet.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }, { name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%202%20Scene%203.mp4?alt=media&token=798450ef-0577-4da2-b815-e27c2308c132',
      },
    ],
  },
  {
    id: 3,
    title: 'Pattern Development',
    icon: React.createElement(RulerIcon),
    description: 'First patterns drafted using measurement specs and tech pack.',
    timeline: '3 - 5 days',
    story: [
      {
        id: '3-1',
        text: 'Pattern maker drafts the garment pieces based on tech pack measurements.',
        stakeholders: [{ name: 'Pattern Maker', icon: STAKEHOLDER_ICONS.PATTERN_MAKER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%203%20Scene%201.mp4?alt=media&token=6372c991-e626-4e08-8d9e-20c76d034b2f',
      },
      {
        id: '3-2',
        text: 'Sampling and QA teams check for construction feasibility.',
        stakeholders: [{ name: 'Pattern Maker', icon: STAKEHOLDER_ICONS.PATTERN_MAKER }, { name: 'Sampling', icon: STAKEHOLDER_ICONS.SAMPLING_TEAM }, { name: 'QA', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%203%20scene%202.mp4?alt=media&token=341880e0-1491-43a6-8687-ac78f1d75476',
      },
    ],
  },
    {
    id: 4,
    title: 'Proto Sample Development',
    icon: React.createElement(ScissorsIcon),
    description: 'First physical garment made for design and construction check using similar/available material, sewn, and finished.',
    timeline: '7–12 days',
    story: [
      {
        id: '4-1',
        text: 'The proto begins with cutting substitute fabric based on the drafted pattern.',
        stakeholders: [{ name: 'Sampling Team', icon: STAKEHOLDER_ICONS.SAMPLING_TEAM }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%204%20Scene%201.mp4?alt=media&token=8da4fbc9-f00a-4067-89fe-b5e93e4b974c',
      },
      {
        id: '4-2',
        text: 'The sample team stitches the pieces as per the tech pack construction details.',
        stakeholders: [{ name: 'Sampling Team', icon: STAKEHOLDER_ICONS.SAMPLING_TEAM }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%204%20Scene%202.mp4?alt=media&token=0ed6de2e-a32e-4068-b97e-c161f7d6e55e',
      },
      {
        id: '4-3',
        text: 'The proto sample undergoes an internal review to check if design intent is met.',
        stakeholders: [{ name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%204%20Scene%203.mp4?alt=media&token=dceaf6ab-df74-4485-9094-8b66430bb803',
      },
    ],
  },
  {
    id: 5,
    title: 'Fit Comments & Revisions',
    icon: React.createElement(FilePenIcon),
    description: 'Buyer checks proto, shares corrections; revisions made.',
    timeline: '7–14 days',
    story: [
      {
        id: '5-1',
        text: 'The proto sample is sent to the buyer for review on fit and design intent.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%205%20Scene%201.mp4?alt=media&token=698a2a8f-5356-46d7-9450-04f047481b14',
      },
      {
        id: '5-2',
        text: "The buyer’s technical and design teams test the garment on a fit model.",
        stakeholders: [{ name: 'Buyer (Designer + Technical Team)', icon: STAKEHOLDER_ICONS.BUYER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%205%20Scene%202.mp4?alt=media&token=52d6c87f-84bf-4d0b-90fa-b846c912e655',
      },
      {
        id: '5-3',
        text: 'Fit comments are shared, requiring pattern corrections and revised samples.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }, { name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }, { name: 'Pattern Maker', icon: STAKEHOLDER_ICONS.PATTERN_MAKER }, { name: 'Sampling Team', icon: STAKEHOLDER_ICONS.SAMPLING_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%205%20Scene%203.mp4?alt=media&token=397e4c8a-792f-420f-bf1a-e9d1e98f76bc',
      },
    ],
  },
  {
    id: 6,
    title: 'Fabric & Trim Approvals',
    icon: React.createElement(SplineIcon),
    description: 'Lab dips, trims, and accessories tested & approved.',
    timeline: '10–20 days, runs parallel to samples',
    story: [
      {
        id: '6-1',
        text: 'Suppliers send fabric swatches, lab dips, and trim samples to the factory.',
        stakeholders: [{ name: 'Suppliers', icon: STAKEHOLDER_ICONS.SUPPLIER }, { name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%206%20Scene%201.mp4?alt=media&token=a0e9e9eb-7d3b-41c7-a715-f0d0dd7217a1',
      },
      {
        id: '6-2',
        text: 'Factory QA conducts performance tests like wash/shrink tests before approvals are locked.',
        stakeholders: [{ name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }, { name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%206%20Scene%203.mp4?alt=media&token=939f0736-0507-4fc3-b7ba-3ddcc2db4cda',
      },
      {
        id: '6-3',
        text: 'The buyer approves or requests changes in color, quality, and performance.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%206%20Scene%202.mp4?alt=media&token=2f037bc9-8179-4967-a1c6-8846ddb3b305',
      },
    ],
  },
  {
    id: 7,
    title: 'Size Set Samples',
    icon: React.createElement(RulerIcon),
    description: 'Multiple sizes checked for fit consistency.',
    timeline: '7–10 days',
    story: [
      {
        id: '7-1',
        text: 'Pattern maker grades the base size into all required sizes.',
        stakeholders: [{ name: 'Pattern Maker', icon: STAKEHOLDER_ICONS.PATTERN_MAKER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%207%20Scene%201.mp4?alt=media&token=839f36d7-375d-4f67-84bb-a04d6614d54e',
      },
      {
        id: '7-2',
        text: 'Size set samples are stitched and tested for proportion and fit accuracy.',
        stakeholders: [{ name: 'Sampling Team', icon: STAKEHOLDER_ICONS.SAMPLING_TEAM }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%207%20Scene%202.mp4?alt=media&token=ac231017-b96e-4b78-8ba8-da890cadf4ae',
      },
      {
        id: '7-3',
        text: 'Buyer reviews size sets to ensure consistency across the range.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }, { name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%207%20scene%203.mp4?alt=media&token=0dd89c43-5812-4870-a8cb-53813ca8f24e',
      },
    ],
  },
  {
    id: 8,
    title: 'Pre-Production Sample (PPS)',
    icon: React.createElement(ShirtIcon),
    description: 'Final “golden sample” made with approved fabric and trims.',
    timeline: '10–15 days',
    story: [
      {
        id: '8-1',
        text: 'The pre-production sample is made with actual approved fabric, trims, and labels.',
        stakeholders: [{ name: 'Sampling Team', icon: STAKEHOLDER_ICONS.SAMPLING_TEAM }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%208%20Scene%201.mp4?alt=media&token=e708d40e-1b8e-4e1f-ae0a-dd9333ec1bd8',
      },
      {
        id: '8-2',
        text: 'This ‘golden sample’ becomes the benchmark for bulk production.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%208%20Scene%202.mp4?alt=media&token=1270d6ef-0b1c-4517-af79-bd0f6e468dcb',
      },
      {
        id: '8-3',
        text: 'With PPS approval, the factory receives the green signal to start bulk production.',
        stakeholders: [{ name: 'Buyer', icon: STAKEHOLDER_ICONS.BUYER }, { name: 'Merchandiser', icon: STAKEHOLDER_ICONS.MERCHANDISER }, { name: 'QA Team', icon: STAKEHOLDER_ICONS.QA_TEAM }],
        videoSrc: 'https://firebasestorage.googleapis.com/v0/b/clo-virtual-fashion.firebasestorage.app/o/Stage%208%20Scene%203.mp4?alt=media&token=02e9aff6-084e-4edf-8233-098d0914b78c',
      },
    ],
  },
];