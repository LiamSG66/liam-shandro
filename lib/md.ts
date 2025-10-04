import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDir = path.join(process.cwd(), 'content');
const blogDir = path.join(contentDir, 'blog');

export type PostMeta = {
  slug: string;
  title: string;
  description?: string;
  date: string;
};

export async function getPostSlugs() {
  return fs.readdirSync(blogDir).filter((f) => f.endsWith('.md'));
}

export async function getPostBySlug(slug: string) {
  const fileName = slug.endsWith('.md') ? slug : `${slug}.md`;
  const fullPath = path.join(blogDir, fileName);
  const file = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(file);
  const processed = await remark().use(html).process(content);
  const contentHtml = processed.toString();
  return {
    meta: {
      slug: path.basename(fileName, '.md'),
      title: data.title || 'Untitled',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
    } as PostMeta,
    contentHtml,
  };
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const slugs = await getPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const { meta } = await getPostBySlug(slug);
      return meta;
    })
  );
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}
