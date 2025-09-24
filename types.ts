import React from 'react';

export interface Stakeholder {
  name: string;
  icon: string;
}

export interface StoryScene {
  id: string;
  text: string;
  stakeholders: Stakeholder[];
  videoSrc: string;
}

export interface Stage {
  id: number;
  title: string;
  icon: React.ReactElement;
  description: string;
  story: StoryScene[];
  timeline: string;
}