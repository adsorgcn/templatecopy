// Everything the pages need to know about courses, worked out from the content files.
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site.config';

export type Course = CollectionEntry<'courses'>;
export type Teacher = CollectionEntry<'teachers'>;
export type Path = CollectionEntry<'paths'>;

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

export async function allCourses() {
  return (await getCollection('courses')).sort(byOrder);
}
export async function allTeachers() {
  return (await getCollection('teachers')).sort(byOrder);
}
export async function allPaths() {
  return (await getCollection('paths')).sort(byOrder);
}

export const levelInfo = {
  beginner: { label: 'Beginner', peaks: 1, grade: 'Easy going' },
  intermediate: { label: 'Intermediate', peaks: 2, grade: 'Steady climb' },
  advanced: { label: 'Advanced', peaks: 3, grade: 'Steep' },
} as const;

export function chapterMinutes(c: Course) {
  return c.data.chapters.map((ch) => ch.lessons.reduce((a, l) => a + l.minutes, 0));
}
export function totalMinutes(c: Course) {
  return chapterMinutes(c).reduce((a, b) => a + b, 0);
}
export function lessonCount(c: Course) {
  return c.data.chapters.reduce((a, ch) => a + ch.lessons.length, 0);
}
export function hoursPerWeek(c: Course) {
  return c.data.hoursPerWeek ?? site.cohort.defaultHoursPerWeek;
}
export function totalHours(c: Course) {
  return c.data.weeks * hoursPerWeek(c);
}
export function seats(c: Course) {
  return c.data.seats ?? site.cohort.seats;
}

/** cohorts that have not started yet, soonest first */
export function upcoming(c: Course, now = new Date()) {
  return c.data.cohorts.filter((k) => k.start.getTime() >= now.getTime() - 864e5).sort((a, b) => a.start.getTime() - b.start.getTime());
}
export function nextCohort(c: Course) {
  return upcoming(c)[0];
}

/** payment link for a course, path or plan; falls back to the site-wide link */
export function checkoutFor(own?: string) {
  return own && own.trim() ? own : site.payments.checkoutUrl;
}

/** every future cohort across all courses, soonest first */
export async function departures(limit = 6) {
  const list = (await allCourses()).flatMap((c) => upcoming(c).map((k) => ({ course: c, ...k })));
  return list.sort((a, b) => a.start.getTime() - b.start.getTime()).slice(0, limit);
}

export function previewLessons(c: Course) {
  return c.data.chapters.flatMap((ch, i) => ch.lessons.filter((l) => l.preview).map((l) => ({ ...l, chapter: i + 1 })));
}
