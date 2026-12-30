import { Fragment, useRef } from "react";

function PublicationTeaser({ title, teaser }) {
  const trigger = useRef(null);
  const dialog = useRef(null);
  const { src, alt, width, height, source } = teaser;

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="publication-teaser"
        aria-haspopup="dialog"
        aria-label={`Enlarge image for ${title}`}
        onClick={() => dialog.current.showModal()}
      >
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </button>
      <dialog
        ref={dialog}
        className="publication-image-dialog"
        aria-label={title}
        onClose={() => trigger.current.focus({ preventScroll: true })}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="publication-image-viewer">
          <div className="publication-image-toolbar">
            <button type="button" onClick={() => dialog.current.close()}>Close</button>
            {source && <a href={source}>Image source</a>}
          </div>
          <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}

export function PublicationEntry({ title, authors, venue, venueHighlight, links, note, teaser }) {
  return (
    <li className="publication-entry">
      <article className={teaser ? "publication publication-with-teaser" : "publication"}>
        {teaser && <PublicationTeaser title={title} teaser={teaser} />}
        <div className="publication-details">
          <h3>{title}</h3>
          <p>
            {authors.split(/(Jenna Kang\*?)/).map((part, index) =>
              index % 2 ? <strong key={index}>{part}</strong> : part
            )}
          </p>
          <p>{venue}{venueHighlight && <> <strong>{venueHighlight}</strong>.</>}</p>
          {links && (
            <p>
              {links.map(({ label, href }, index) => (
                <Fragment key={label}>
                  {index > 0 && " "}
                  [<a href={href}>{label}</a>]
                </Fragment>
              ))}
            </p>
          )}
          {note && <p>{note}</p>}
        </div>
      </article>
    </li>
  );
}
