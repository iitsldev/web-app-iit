// Applies a translation dictionary (src/data/nmc-i18n/<locale>.json) to the English
// curriculum data. Any text without a translation stays in English.
const KEEP = new Set(['id', 'key', 'icon', 'phase', 'areaKey', 'references']);

function translate(value, terms, key) {
  if (KEEP.has(key)) return value;
  if (typeof value === 'string') return terms[value] || value;
  if (Array.isArray(value)) return value.map((item) => translate(item, terms, key));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, translate(v, terms, k)])
    );
  }
  return value;
}

export function localizeNmc(data, dictionary) {
  const terms = dictionary?.terms || {};
  const courses = dictionary?.courses || {};
  const localized = dictionary ? translate(data, terms) : data;

  return {
    ...localized,
    courseOutlines: data.courseOutlines.map((course, index) => ({
      ...localized.courseOutlines[index],
      ...(courses[course.code] || {}),
      // Lets visitors search with either the translated or the English/Pāli words.
      searchText: [course.name, course.code, course.description, course.topics]
        .concat(
          dictionary
            ? [localized.courseOutlines[index].name, ...Object.values(courses[course.code] || {})]
            : []
        )
        .join(' ')
        .toLowerCase(),
    })),
  };
}
