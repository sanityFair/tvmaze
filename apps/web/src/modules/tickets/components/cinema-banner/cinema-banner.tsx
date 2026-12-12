import pictureHouse from './picture-house.svg';

import styles from './cinema-banner.module.css';

export const CinemaBanner = ({ title, label }: { title: string; label: string }) => (
  <header className={styles.banner}>
    <img src={pictureHouse} alt="" className={styles.art} />
    <div className={styles.caption}>
      <p className="mb-2 text-xs font-medium tracking-[0.16em] text-[#efc686] uppercase">{label}</p>
      <h1 className="font-heading text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h1>
    </div>
  </header>
);
