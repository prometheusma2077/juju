import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          最新文章
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {posts.length === 0
            ? '暂无文章，敬请期待'
            : `共 ${posts.length} 篇文章`}
        </p>
      </section>

      {/* Posts Grid */}
      {posts.length > 0 ? (
        <div className="grid gap-6 md:gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-200"
            >
              <div className="space-y-3">
                {/* Title */}
                <Link href={`/posts/${post.slug}`}>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                </Link>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>{post.author}</span>
                  <span>
                    {new Date(post.date).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                    })}
                  </span>
                </div>

                {/* Summary */}
                {post.summary && (
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {post.summary}
                  </p>
                )}

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Read More */}
                <Link
                  href={`/posts/${post.slug}`}
                  className="inline-block mt-4 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors"
                >
                  阅读全文 →
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-600 dark:text-gray-400">
          <p>还没有发布任何文章。</p>
          <p className="text-sm mt-2">
            在 posts 目录中添加 Markdown 文件开始写作吧！
          </p>
        </div>
      )}
    </div>
  );
}
