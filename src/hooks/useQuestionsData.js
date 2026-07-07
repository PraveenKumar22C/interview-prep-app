import { useMemo } from "react";
import { CATEGORIES, uid } from "../constants/categories.js";

export function useQuestionsData(questionsData) {
  const data = useMemo(() => {
    const out = {};
    CATEGORIES.forEach((c) => {
      out[c.key] = (questionsData[c.key] || []).map((e, i) => ({
        id: uid(c.key, i),
        question: e.question,
        answer: e.answer,
      }));
    });
    return out;
  }, [questionsData]);

  const counts = useMemo(() => {
    const c = {};
    CATEGORIES.forEach((cat) => (c[cat.key] = data[cat.key]?.length || 0));
    c.all = Object.values(c).reduce((a, b) => a + b, 0);
    return c;
  }, [data]);

  return { data, counts };
}