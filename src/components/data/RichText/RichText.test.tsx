// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { mount } from '@/test/render';
import { RichText } from './RichText';

describe('RichText — multimédia', () => {
  it('rend une image pour ![légende](url)', () => {
    const { el } = mount(<RichText text={'Avant.\n\n![Kó d’un entraînement](https://cdn.example.com/photo.jpg)\n\nAprès.'} />);
    const img = el.querySelector('figure img');
    expect(img?.getAttribute('src')).toBe('https://cdn.example.com/photo.jpg');
    expect(img?.getAttribute('alt')).toBe('Kó d’un entraînement');
    expect(img?.getAttribute('loading')).toBe('lazy');
  });

  it('rend un lecteur vidéo pour une URL YouTube en ![titre](url)', () => {
    const { el } = mount(<RichText text={'![Résumé du combat](https://youtu.be/dQw4w9WgXcQ)'} />);
    expect(el.querySelector('figure img')).toBeNull();
    expect(el.querySelector('button')).toBeTruthy();
  });

  it('rend un lecteur vidéo pour une URL Facebook seule sur sa ligne', () => {
    const { el } = mount(<RichText text={'https://www.facebook.com/watch/?v=123456'} />);
    expect(el.querySelector('button')).toBeTruthy();
    expect(el.querySelector('p a')).toBeNull();
  });

  it('rend un lecteur <video> pour un MP4 direct', () => {
    const { el } = mount(<RichText text={'https://cdn.example.com/clip.mp4'} />);
    expect(el.querySelector('button')).toBeTruthy();
  });

  it('rend un lien pour une URL non-média seule sur sa ligne', () => {
    const { el } = mount(<RichText text={'https://example.com/article'} />);
    const a = el.querySelector('p a');
    expect(a?.getAttribute('href')).toBe('https://example.com/article');
    expect(a?.getAttribute('target')).toBe('_blank');
  });

  it('ne transforme pas une image en ligne dans un paragraphe', () => {
    const { el } = mount(<RichText text={'Texte avec ![pas une image](https://x.com/a.jpg) inline.'} />);
    expect(el.querySelector('figure img')).toBeNull();
    expect(el.querySelector('p')).toBeTruthy();
  });
});

describe('RichText — syntaxe existante inchangée', () => {
  it('titres, listes, citation, gras et lien markdown', () => {
    const { el } = mount(
      <RichText text={'## Titre\n\n- un\n- deux\n\n> citation\n\nDu **gras** et [un lien](https://example.com).'} />,
    );
    expect(el.querySelector('h2')?.textContent).toBe('Titre');
    expect(el.querySelectorAll('li')).toHaveLength(2);
    expect(el.querySelector('blockquote')?.textContent).toBe('citation');
    expect(el.querySelector('strong')?.textContent).toBe('gras');
    expect(el.querySelector('p a')?.getAttribute('href')).toBe('https://example.com');
  });
});
