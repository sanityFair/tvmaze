import type { CinemaHall } from '@tvmaze/contracts';

import styles from './seat-map.module.css';

type SeatMapProps = { rows: CinemaHall['rows']; selected?: string; onChoose: (id: string) => void };

export const SeatMap = ({ rows, selected, onChoose }: SeatMapProps) => (
  <fieldset className={styles.room}>
    <legend className="sr-only">Cinema seating plan</legend>
    <svg className={styles.screen} viewBox="0 0 360 46" aria-hidden="true">
      <path d="M15 15Q180-5 345 15l-19 21q-146-19-292 0Z" fill="currentColor" opacity=".08" />
      <path d="M15 14Q180-6 345 14" stroke="currentColor" strokeWidth="3" fill="none" />
      <text x="180" y="28" textAnchor="middle" fill="currentColor" fontSize="10" letterSpacing="3">
        SCREEN
      </text>
    </svg>
    {rows.map((row) => (
      <div className={styles.row} key={row.label}>
        {row.seats.map((seat) => (
          <button
            key={seat.id}
            type="button"
            disabled={!seat.available}
            className={styles.seat}
            aria-label={'Seat ' + seat.id + (seat.available ? '' : ', unavailable')}
            aria-pressed={seat.id === selected}
            onClick={() => onChoose(seat.id)}
          >
            <svg viewBox="0 0 42 37" aria-hidden="true">
              <rect className={styles.cushion} x="7" y="3" width="28" height="23" rx="6" />
              <path className={styles.frame} d="M4 16v10q0 5 5 5h24q5 0 5-5V16M9 33v2m24-2v2" />
              {seat.available ? (
                <text x="21" y="18" textAnchor="middle">
                  {seat.id}
                </text>
              ) : (
                <path className={styles.frame} d="m18 11 6 6m0-6-6 6" />
              )}
            </svg>
          </button>
        ))}
      </div>
    ))}
    <ul className={styles.legend} aria-label="Seat availability">
      <li>
        <i aria-hidden />
        Available
      </li>
      <li>
        <i aria-hidden />
        Selected
      </li>
      <li>
        <i aria-hidden>×</i>Unavailable
      </li>
    </ul>
  </fieldset>
);
