// What a piece of content must contain. Add a file to a folder in
// src/content/ and it shows up on the site; this file checks its fields.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { site } from './site.config';

const idsOf = <T extends readonly { id: string }[]>(list: T) =>
  list.map((item) => item.id) as [T[number]['id'], ...T[number]['id'][]];

// A link you are paid for, shown in a "sponsored" box under a doc.
const sponsoredLink = z.object({
  name: z.string(),
  url: z.url(),
  note: z.string(),
});

// src/content/docs/<chapter>/<page>.md  →  /docs/<chapter>/<page>/
const manualDocs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(40),
    group: z.enum(idsOf(site.docGroups)),
    order: z.number(),
    updated: z.coerce.date(),
    // Terms for the A–Z index, e.g. ["backoff", "retries: limits"].
    keywords: z.array(z.string()).default([]),
    sponsored: z.array(sponsoredLink).default([]),
  }),
});

const param = z.object({
  name: z.string(),
  in: z.enum(['path', 'query', 'body', 'header']),
  type: z.string(),
  required: z.boolean().default(false),
  description: z.string(),
});

// src/content/api/<endpoint>.md  →  /api/<endpoint>/
const apiReference = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/api' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(40),
    group: z.enum(idsOf(site.api.groups)),
    order: z.number(),
    method: z.enum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']),
    path: z.string().startsWith('/'),
    params: z.array(param).default([]),
    // Request examples, one tab each. lang is the highlighter language.
    samples: z.array(z.object({ label: z.string(), lang: z.string(), code: z.string() })).min(1),
    response: z.object({ status: z.number(), body: z.string() }),
    keywords: z.array(z.string()).default([]),
  }),
});

// src/content/changelog/<version>.md  →  /changelog/#v<version>
const releases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/changelog' }),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.enum(['new', 'improved', 'fixed', 'deprecated'])).min(1),
  }),
});

// One JSON list of the parts of your service shown on /status/.
const systems = defineCollection({
  loader: file('./src/content/status/systems.json'),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    state: z.enum(['operational', 'degraded', 'outage', 'maintenance']),
  }),
});

// src/content/incidents/<date>-<name>.md, listed on /status/.
const incidents = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/incidents' }),
  schema: z.object({
    title: z.string(),
    impact: z.enum(['minor', 'major', 'maintenance']),
    started: z.coerce.date(),
    resolved: z.coerce.date().optional(),
    systems: z.array(z.string()).min(1),
  }),
});

// About and legal pages. Write {{name}}, {{email}}, {{company}} or {{url}}
// and the values from site.config.ts are filled in.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(40),
    updated: z.coerce.date(),
  }),
});

// The names on the left are the collection names used across the site.
export const collections = { docs: manualDocs, api: apiReference, changelog: releases, systems, incidents, pages };
