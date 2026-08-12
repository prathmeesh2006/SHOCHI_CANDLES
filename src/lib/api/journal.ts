import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { JournalPost } from '@/types';

const journalDir = path.join(process.cwd(), 'src/content/journal');

export async function getJournalPosts(): Promise<JournalPost[]> {
  if (!fs.existsSync(journalDir)) return [];
  const files = fs.readdirSync(journalDir).filter((f) => f.endsWith('.mdx'));
  const posts = files.map((file) => {
    const source = fs.readFileSync(path.join(journalDir, file), 'utf8');
    const { data, content } = matter(source);
    return {
      slug: file.replace('.mdx', ''),
      title: data.title ?? 'Untitled',
      date: data.date ?? new Date().toISOString(),
      excerpt: data.excerpt ?? '',
      coverImage: data.coverImage ?? '/images/journal/default.jpg',
      content,
    } as JournalPost;
  });
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getJournalPost(slug: string): Promise<JournalPost | null> {
  const filePath = path.join(journalDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const source = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(source);
  return {
    slug,
    title: data.title ?? 'Untitled',
    date: data.date ?? new Date().toISOString(),
    excerpt: data.excerpt ?? '',
    coverImage: data.coverImage ?? '/images/journal/default.jpg',
    content,
  } as JournalPost;
}