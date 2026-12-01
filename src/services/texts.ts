import i18n from '@/locales';
import { run } from './_shared';

type Bundle = Record<string, unknown>;

const setDeep = (target: Bundle, path: string, value: string) => {
  const parts = path.split('.');
  let cur = target;
  for (const part of parts.slice(0, -1)) {
    cur[part] = (cur[part] ?? {}) as Bundle;
    cur = cur[part] as Bundle;
  }
  cur[parts[parts.length - 1]!] = value;
};

/**
 * Surcharges de textes publiées dans `site_texts` (admin → Textes du site) :
 * injectées dans le bundle i18n « common » — les `t()` existants les prennent
 * en compte sans modification. Appelé une fois au démarrage.
 */
export async function applyTextOverrides(): Promise<void> {
  const res = await run((db) => db.from('site_texts').select('key,value_fr,value_en').eq('status', 'published'));
  if (res.error || !res.data?.length) return;
  for (const lng of ['fr', 'en'] as const) {
    const bundle: Bundle = {};
    for (const row of res.data) {
      const value = lng === 'fr' ? row.value_fr : row.value_en;
      if (value) setDeep(bundle, row.key, value);
    }
    if (Object.keys(bundle).length > 0) i18n.addResourceBundle(lng, 'common', bundle, true, true);
  }
}
