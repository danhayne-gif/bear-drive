/** Tailwind build for Bear Drive. Run `npm run build:css` after changing classes in index.html or js/. */
module.exports = {
  content: ['./index.html', './js/*.js'],
  safelist: ['line-clamp-2', 'min-w-[180px]'],
  theme: {
    extend: {
      colors: {
        tactical: { bg: '#090d14', card: '#111827', border: '#1f2937', stander: '#22c55e', walker: '#f97316', topo: '#06b6d4' }
      }
    }
  }
};
