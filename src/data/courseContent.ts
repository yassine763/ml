import { CourseChapter } from '../types/course';
import { chapter1 } from './chapter1';
import { chapter2 } from './chapter2';
import { chapter3 } from './chapter3';
import { chapter4 } from './chapter4';

export const COURSE_CHAPTERS: CourseChapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
];

export const ALL_SECTIONS = COURSE_CHAPTERS.flatMap((chapter) =>
  chapter.sections.map((section) => ({
    chapterId: chapter.id,
    chapterNumber: chapter.number,
    sectionId: section.id,
    sectionNumber: section.number,
    title: section.title,
  }))
);

export const TOTAL_SECTION_COUNT = ALL_SECTIONS.length;
