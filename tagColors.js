// tagColors.js - shared tag color mapping / hashing
// Provides deterministic color classes for any tag.

const predefined = {
  Conceptual: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  Debugging: 'bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300',
  'Edge Case': 'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300',
  Algorithm: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300',
  Efficiency: 'bg-lime-100 text-lime-800 dark:bg-lime-900/50 dark:text-lime-300',
  Intuition: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
  Math: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300'
};

const palette = [
  'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300',
  'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
  'bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300',
  'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
  'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300',
  'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300',
  'bg-lime-100 text-lime-800 dark:bg-lime-900/50 dark:text-lime-300',
  'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300',
  'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300',
  'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
];

const cache = {};

function hashTag(tag) {
  let h = 0;
  for (let i = 0; i < tag.length; i++) h = (h * 31 + tag.charCodeAt(i)) >>> 0;
  return h;
}

export function getTagColor(tag) {
  if (!tag) return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';
  if (predefined[tag]) return predefined[tag];
  if (cache[tag]) return cache[tag];
  const idx = hashTag(tag) % palette.length;
  cache[tag] = palette[idx];
  return cache[tag];
}
