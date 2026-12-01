import { LOCAL_DISCIPLINES, type DisciplineEntry, type DisciplineStat, type DisciplineTitle } from '@/config/disciplines';
import type { Lang } from '@/routes/paths';
import { allowDemoContent, run, success, type ServiceResult } from './_shared';

const L = (fr: string | null | undefined, en: string | null | undefined) => ({ fr: fr ?? '', en: en ?? '' });

/**
 * Disciplines du parcours (boxe, kickboxing, karaté) — publiées dans l'admin,
 * sinon repli sur le contenu vérifié local (`LOCAL_DISCIPLINES`).
 */
export async function listDisciplines(_lang: Lang): Promise<ServiceResult<DisciplineEntry[]>> {
  const res = await run((db) => {
    let q = db.from('disciplines').select('*').eq('status', 'published');
    if (!allowDemoContent) q = q.eq('is_demo', false);
    return q.order('sort_order');
  });
  const rows = res.error || !res.data ? [] : res.data.filter((r) => !r.is_demo);
  if (rows.length === 0) return success([...LOCAL_DISCIPLINES]);
  return success(
    rows.map((r) => ({
      id: r.slug,
      name: L(r.name_fr, r.name_en),
      current: r.is_current,
      history: L(r.history_fr, r.history_en),
      belt: r.belt_fr || r.belt_en ? L(r.belt_fr, r.belt_en) : null,
      titles: (r.titles as unknown as DisciplineTitle[]) ?? [],
      stats: (r.stats as unknown as DisciplineStat[]) ?? [],
      results: r.results_fr || r.results_en ? L(r.results_fr, r.results_en) : null,
    })),
  );
}
