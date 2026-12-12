import { useState } from 'react';
import type { ClipLocale, FotoLocale, SezioneMedia, VideoYouTube } from '../data/media';
import { Accordion } from './ui';

/** Es. "3 video" oppure "3 foto, 1 video" */
function conteggio(sezione: SezioneMedia) {
  const foto = sezione.items.filter((it) => it.tipo === 'foto').length;
  const video = sezione.items.filter((it) => it.tipo !== 'foto').length;
  const parti: string[] = [];
  if (foto) parti.push(foto + (foto === 1 ? ' foto' : ' foto'));
  if (video) parti.push(video + ' video');
  return parti.join(', ');
}

const mediaUrl = (file: string) => import.meta.env.BASE_URL + 'media/' + file;

/** Video e foto educative di una scheda, dentro una tendina chiusa di default */
export function MediaGallery({ sezione, accent }: { sezione: SezioneMedia; accent?: string }) {
  return (
    <div className="media-wrap">
      <Accordion title={sezione.titolo} subtitle={conteggio(sezione)} emoji="👀" accent={accent}>
        <p className="media-note" role="note">
          {sezione.nota}
        </p>
        <div className="media-list">
          {sezione.items.map((it) =>
            it.tipo === 'youtube' ? (
              <VideoCard key={it.id} item={it} />
            ) : it.tipo === 'foto' ? (
              <FotoCard key={it.file + it.titolo} item={it} />
            ) : (
              <ClipCard key={it.file} item={it} />
            ),
          )}
        </div>
        {sezione.link && (
          <a className="media-link" href={sezione.link.href} target="_blank" rel="noopener noreferrer">
            {sezione.link.label} <span aria-hidden="true">↗</span>
          </a>
        )}
      </Accordion>
    </div>
  );
}

/** Facade click-to-play: l'iframe YouTube (nocookie) si carica solo dopo il tocco */
function VideoCard({ item }: { item: VideoYouTube }) {
  const [play, setPlay] = useState(false);
  const watch = 'https://www.youtube.com/watch?v=' + item.id + (item.start ? '&t=' + item.start + 's' : '');
  const embed =
    'https://www.youtube-nocookie.com/embed/' + item.id + '?autoplay=1&rel=0' + (item.start ? '&start=' + item.start : '');
  return (
    <figure className="media-card media-card--video">
      <div className="media-frame">
        {play ? (
          <iframe
            src={embed}
            title={item.titolo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="media-poster"
            onClick={() => setPlay(true)}
            aria-label={'Riproduci il video: ' + item.titolo}
          >
            <img src={mediaUrl('video-' + item.id + '.jpg')} alt="" width={480} height={270} loading="lazy" decoding="async" />
            <span className="media-play" aria-hidden="true">
              <svg viewBox="0 0 68 48" width="62" height="44">
                <path
                  d="M66.5 7.7a8.6 8.6 0 0 0-6-6C55.1 0 34 0 34 0S12.9 0 7.5 1.7a8.6 8.6 0 0 0-6 6A90 90 0 0 0 0 24a90 90 0 0 0 1.5 16.3 8.6 8.6 0 0 0 6 6C12.9 48 34 48 34 48s21.1 0 26.5-1.7a8.6 8.6 0 0 0 6-6A90 90 0 0 0 68 24a90 90 0 0 0-1.5-16.3z"
                  fill="#f00"
                />
                <path d="M45 24 27 14v20z" fill="#fff" />
              </svg>
            </span>
            <span className="media-durata" aria-hidden="true">
              {item.durata}
            </span>
          </button>
        )}
      </div>
      <figcaption className="media-cap">
        <strong>{item.titolo}</strong>
        <span className="media-fonte">Video: {item.fonte} · in inglese</span>
        <span className="media-desc">{item.descrizione}</span>
        <a className="media-ext" href={watch} target="_blank" rel="noopener noreferrer">
          Apri su YouTube <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}

function FotoCard({ item }: { item: FotoLocale }) {
  return (
    <figure className="media-card">
      <a className="media-img" href={mediaUrl(item.file)} target="_blank" rel="noopener noreferrer" aria-label={'Ingrandisci: ' + item.titolo}>
        <img src={mediaUrl(item.file)} alt={item.titolo + '. ' + item.descrizione} loading="lazy" decoding="async" />
      </a>
      <figcaption className="media-cap">
        <strong>{item.titolo}</strong>
        <span className="media-desc">{item.descrizione}</span>
        <span className="media-attr">
          <a href={item.fonteUrl} target="_blank" rel="noopener noreferrer">
            {item.attribuzione}
          </a>
        </span>
      </figcaption>
    </figure>
  );
}

function ClipCard({ item }: { item: ClipLocale }) {
  return (
    <figure className="media-card">
      <div className="media-img media-img--clip">
        <video
          src={mediaUrl(item.file)}
          poster={mediaUrl(item.poster)}
          playsInline
          muted
          loop
          controls
          preload="metadata"
          aria-label={item.titolo}
        />
      </div>
      <figcaption className="media-cap">
        <strong>{item.titolo}</strong>
        <span className="media-desc">{item.descrizione}</span>
        <span className="media-attr">
          <a href={item.fonteUrl} target="_blank" rel="noopener noreferrer">
            {item.attribuzione}
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
