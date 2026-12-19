import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { setRequestLocale } from 'next-intl/server';

import { routing } from '@/core/i18n/config';
import { Link } from '@/core/i18n/navigation';
import { envConfigs } from '@/config';
import { SongHarmoniumPlayer } from '@/shared/blocks/harmonium/song-player';
import {
  getStudyNote,
  SONG_STUDIES,
} from '@/shared/blocks/harmonium/song-study';
import {
  getHarmoniumSongBySlug,
  HARMONIUM_SONGS,
} from '@/shared/blocks/harmonium/songs-data';
import { TrackedPdfDownloadLink } from '@/shared/blocks/harmonium/tracked-download-link';
import {
  absoluteUrl,
  createBreadcrumbJsonLd,
  createFaqJsonLd,
  JsonLd,
} from '@/shared/components/seo/json-ld';
import { getMetadata } from '@/shared/lib/seo';

export const revalidate = 3600;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    HARMONIUM_SONGS.map((song) => ({
      locale,
      slug: song.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const song = getHarmoniumSongBySlug(slug);
  if (!song) {
    return {};
  }

  const fullTitle = `${song.title} Harmonium Notes (Sargam) | Play Harmonium`;
  const compactTitle = `${song.title} Harmonium Notes (Sargam)`;

  return getMetadata({
    title: fullTitle.length <= 65 ? fullTitle : compactTitle,
    description: SONG_STUDIES[song.slug]
      ? `${song.title} harmonium notes and Sargam practice excerpts with western pitches, slow demo playback, and a free downloadable PDF. Reference Sa = C4.`
      : song.description,
    keywords: song.keywords,
    canonicalUrl: `/songs/${song.slug}`,
  })({ params: Promise.resolve({ locale }) });
}

export default async function SongDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const song = getHarmoniumSongBySlug(slug);
  if (!song) {
    notFound();
  }

  const pageUrl = absoluteUrl(envConfigs.app_url, `/songs/${song.slug}`);
  const study = SONG_STUDIES[song.slug];
  const relatedSongs = study
    ? study.related.flatMap((slug) => {
        const related = getHarmoniumSongBySlug(slug);
        return related ? [related] : [];
      })
    : HARMONIUM_SONGS.filter((s) => s.slug !== song.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={createBreadcrumbJsonLd([
          { name: 'Play Harmonium', url: absoluteUrl(envConfigs.app_url, '/') },
          {
            name: 'Harmonium Song Notes',
            url: absoluteUrl(envConfigs.app_url, '/songs'),
          },
          { name: `${song.title} Harmonium Notes`, url: pageUrl },
        ])}
      />
      <JsonLd data={createFaqJsonLd(song.faqs)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: `How to Play ${song.title} on Web Harmonium`,
          description: song.description,
          step: song.lines.map((line, index) => ({
            '@type': 'HowToStep',
            position: index + 1,
            name: `${line.label}: ${line.lyricHint}`,
            text: `Practice ${line.lyricHint} on the online harmonium keyboard following the highlighted Sargam keys.`,
          })),
        }}
      />

      <main className="min-h-screen bg-[#faf7f2] font-sans text-[#2a1f1a]">
        <section className="border-b border-[#2a1f1a]/10 bg-white/75 px-4 pt-20 pb-6 sm:pt-28 sm:pb-10">
          <div className="mx-auto max-w-6xl">
            <Link
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#8b2e2e] hover:underline"
              href="/songs"
            >
              <ArrowLeft className="size-4" />
              All Harmonium Song Notes
            </Link>

            <h1 className="mt-2 font-serif text-2xl leading-tight font-bold text-[#2a1f1a] sm:mt-4 sm:text-5xl">
              {song.title} — Harmonium Notes (Sa Re Ga Ma)
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5d4a40] sm:mt-3 sm:text-base sm:leading-7">
              {song.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold sm:mt-5">
              <span className="rounded-full border border-[#8b2e2e]/20 bg-[#fffdf8] px-3 py-1.5 text-[#8b2e2e]">
                {song.artist}
              </span>
              <span className="rounded-full border border-[#2a1f1a]/12 bg-white px-3 py-1.5 text-[#5d4a40]">
                Scale: {song.scale}
              </span>
              <span className="rounded-full border border-[#2a1f1a]/12 bg-white px-3 py-1.5 text-[#5d4a40]">
                Raga / Thaat: {song.ragaOrThaat}
              </span>
              <span className="rounded-full border border-[#2a1f1a]/12 bg-white px-3 py-1.5 text-[#5d4a40]">
                Difficulty: {song.difficulty}
              </span>
              {study && (
                <TrackedPdfDownloadLink
                  href={`/sheets/songs/${song.slug}-harmonium-notes.pdf`}
                  sheetType="song_sheet"
                  slug={song.slug}
                  className="inline-flex min-h-10 items-center rounded-full bg-[#8b2e2e] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#6f2424] sm:ml-auto"
                >
                  Download {song.title} practice PDF
                </TrackedPdfDownloadLink>
              )}
            </div>
          </div>
        </section>

        <section className="px-4 py-6 sm:py-10">
          <div className="mx-auto max-w-6xl">
            <SongHarmoniumPlayer song={song} />
          </div>
        </section>

        {study && (
          <section
            aria-labelledby="song-sheet-heading"
            className="border-t border-[#2a1f1a]/10 px-4 py-10"
          >
            <div className="mx-auto max-w-6xl space-y-5">
              <h2
                id="song-sheet-heading"
                className="font-serif text-2xl font-bold"
              >
                {song.title} Sargam Practice Sheet &amp; Free PDF
              </h2>
              <p className="max-w-3xl text-sm leading-7 text-[#5d4a40]">
                These are short practice excerpts matching the demo above, not a
                complete song score. Middle Sa is C4 at transpose 0; upper and
                lower notes are marked explicitly. Timings are milliseconds at
                1x playback.
              </p>
              <TrackedPdfDownloadLink
                href={`/sheets/songs/${song.slug}-harmonium-notes.pdf`}
                sheetType="song_sheet"
                slug={song.slug}
                className="inline-flex min-h-11 items-center rounded-full bg-[#8b2e2e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6f2424]"
              >
                Download {song.title} practice PDF
              </TrackedPdfDownloadLink>
              <p className="max-w-3xl text-sm leading-7 text-[#5d4a40]">
                {study.focus}
              </p>
              {song.lines.map((line) => (
                <div
                  key={line.label}
                  className="overflow-x-auto rounded-xl border border-[#2a1f1a]/10 bg-[#fffdf8] p-4"
                >
                  <table className="w-full min-w-[32rem] text-left text-sm">
                    <caption className="mb-3 text-left font-semibold">
                      {line.label} — practice excerpt
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col" className="p-2">
                          Sargam
                        </th>
                        <th scope="col" className="p-2">
                          Western pitch
                        </th>
                        <th scope="col" className="p-2">
                          Laptop key
                        </th>
                        <th scope="col" className="p-2">
                          Duration (ms)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {line.steps.map((step, index) => {
                        const note = getStudyNote(step.noteId);
                        return (
                          <tr
                            key={`${step.noteId}-${index}`}
                            className="border-t border-[#2a1f1a]/10"
                          >
                            <td className="p-2">{note.sargam}</td>
                            <td className="p-2">{note.western}</td>
                            <td className="p-2 font-mono">{note.keycap}</td>
                            <td className="p-2">{step.durationMs}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ))}
              <p className="text-sm leading-7">
                New to the symbols? Read the{' '}
                <Link
                  className="text-[#8b2e2e] underline"
                  href="/harmonium-notes"
                >
                  harmonium notes chart
                </Link>{' '}
                and{' '}
                <Link
                  className="text-[#8b2e2e] underline"
                  href="/blog/sargam-notes-on-web-harmonium-complete-guide"
                >
                  Sargam notation reference
                </Link>
                . Return to{' '}
                <Link className="text-[#8b2e2e] underline" href="/songs">
                  all song notes
                </Link>{' '}
                to choose another practice excerpt.
              </p>
            </div>
          </section>
        )}

        <section className="border-t border-[#2a1f1a]/10 bg-white/75 px-4 py-12">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#2a1f1a]">
                Practice Tips for {song.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-[#5d4a40]">
                {song.tips.map((tip) => (
                  <li
                    key={tip}
                    className="rounded-xl border border-[#2a1f1a]/10 bg-[#fffdf8] p-4"
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-bold text-[#2a1f1a]">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 space-y-3">
                {song.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#2a1f1a]/10 bg-[#fffdf8] p-4"
                  >
                    <h3 className="text-sm font-semibold text-[#2a1f1a]">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-[#5d4a40]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#2a1f1a]/10 px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-2xl font-bold text-[#2a1f1a]">
              More Harmonium Song Notes
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedSongs.map((item) => (
                <Link
                  key={item.slug}
                  className="rounded-2xl border border-[#2a1f1a]/10 bg-[#fffdf8] p-4 transition hover:border-[#c8633a]/45"
                  href={`/songs/${item.slug}`}
                >
                  <p className="text-xs font-semibold text-[#8b2e2e]">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-[#2a1f1a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8b2e2e]">
                    Play notes <ArrowRight className="size-3.5" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
