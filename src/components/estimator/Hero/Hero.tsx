import styles from "./Hero.module.css";

export function Hero() {
  return (
    <h1 className={styles.headline}>
      What is
      <br />
      this car
      <br />
      worth?
    </h1>
  );
}
