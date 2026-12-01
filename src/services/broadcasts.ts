import { LOCAL_BROADCASTS, type LocalBroadcast } from '@/config/broadcasts';
import type { Lang } from '@/routes/paths';
import { allowDemoContent, run, success, type ServiceResult } from './_shared';

const L = (fr: string | null | undefined, en: string | null | undefined) => ({ fr: fr ?? '', en: en ?? '' });

/**
 * Passages TV / radio (« À l'antenne ») — publiés dans l'admin,
 * sinon repli sur `LOCAL_BROADCASTS`.
 */
export async function listBroadcasts(_lang: Lang): Promise<ServiceResult<LocalBroadcast[]>> {
  const res = await run((db) => {
    let q = db.from('broadcasts').select('*').eq('status', 'published');
    if (!allowDemoContent) q = q.eq('is_demo', false);
    return q.order('sort_order');
  });
  const rows = res.error || !res.data ? [] : res.data.filter((r) => !r.is_demo);
  if (rows.length === 0) return success([...LOCAL_BROADCASTS]);
  return success(
    rows.map((r) => ({
      id: r.slug,
      show: L(r.show_fr, r.show_en),
      broadcaster: r.broadcaster ?? '',
      kind: r.kind as LocalBroadcast['kind'],
      date: r.broadcast_on,
      url: r.url,
    })),
  );
}
