import React, { useEffect, useState } from 'react';

function Pages() {
  const [id, setId] = useState(1);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.log(err));
  }, [id]);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-gray-900 to-black px-4 py-12">
      <div className="mx-auto max-w-2xl bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20">

        {/* Header */}
        <div className="px-8 py-6 border-b border-white/10">
          <h1 className="text-2xl font-bold text-white tracking-wide">
            Post Viewer
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Browse posts using navigation controls
          </p>
        </div>

        {/* Content */}
        <div className="px-8 py-6">
          {data ? (
            <>
              <div className="flex gap-6 text-sm text-gray-300 mb-4">
                <span>
                  <span className="text-gray-400">User</span> #{data.userId}
                </span>
                <span>
                  <span className="text-gray-400">Post</span> #{data.id}
                </span>
              </div>

              <h2 className="text-xl font-semibold text-white mb-3 leading-snug">
                {data.title}
              </h2>

              <p className="text-gray-300 leading-relaxed">
                {data.body}
              </p>
            </>
          ) : (
            <p className="text-gray-300 animate-pulse">
              Loading post...
            </p>
          )}
        </div>

        {/* Footer / Controls */}
        <div className="px-8 py-6 border-t border-white/10 flex justify-between gap-4">
          <button
            onClick={() => setId(id - 1)}
            disabled={id === 1}
            className="w-full py-2.5 rounded-lg bg-white/10 text-white
                       hover:bg-white/20 transition disabled:opacity-40
                       disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          <button
            onClick={() => setId(id + 1)}
            className="w-full py-2.5 rounded-lg bg-linear-to-r from-indigo-500 to-purple-600
                       text-white font-medium hover:scale-[1.02]
                       transition-transform shadow-lg"
          >
            Next →
          </button>
        </div>

      </div>
    </div>
  );
}

export default Pages;
