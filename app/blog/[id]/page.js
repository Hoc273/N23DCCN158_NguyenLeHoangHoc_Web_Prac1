import Header from "@/components/Header";
import Link from "next/link";

async function getPost(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

export default async function BlogDetail({ params }) {
  
   const { id } = await params;
  const post = await getPost(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      <Header />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16">

        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-indigo-600 transition-colors mb-10 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Back to Blog
        </Link>

        {/* Card */}
        <article className="bg-white rounded-3xl shadow-md border border-gray-100 overflow-hidden">

          {/* Top accent bar */}
          <div className="h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500" />

          <div className="p-7 sm:p-10">

            {/* Badge */}
            <span className="inline-block text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full tracking-widest uppercase mb-4">
              Post #{post.id}
            </span>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 capitalize leading-tight mb-6">
              {post.title}
            </h1>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-gray-100" />
              <span className="text-gray-300 text-xs">✦</span>
              <div className="h-px flex-1 bg-gray-100" />
            </div>

            {/* Body */}
            <p className="text-gray-600 leading-8 text-sm sm:text-base">
              {post.body}
            </p>

            {/* Footer */}
            <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400">
                User #{post.userId}
              </span>
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all"
              >
                ← Back to Blog
              </Link>
            </div>

          </div>
        </article>

      </main>
    </div>
  );
}