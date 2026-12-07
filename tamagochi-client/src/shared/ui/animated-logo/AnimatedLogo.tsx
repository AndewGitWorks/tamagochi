import { NavLink, type NavLinkProps } from 'react-router';

import styles from './AnimatedLogo.module.css';

type AnimatedLogoProps = Omit<NavLinkProps, 'children' | 'className'> & {
  className?: string;
};

const logoLetters = 'Tamagotchi';

export const AnimatedLogo = ({ className, ...props }: AnimatedLogoProps) => {
  return (
    <NavLink
      {...props}
      className={`${styles.logo} ${className ?? ''}`}
      aria-label="Tamagotchi — на главную">
      <span className={styles.letters} aria-hidden="true">
        {[...logoLetters].map((letter, index) => (
          <span className={styles.letter} key={`${letter}-${index}`}>
            {letter}
          </span>
        ))}
      </span>
    </NavLink>
  );
};
