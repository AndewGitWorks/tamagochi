import styles from './FeedbackMessage.module.css';

type FeedbackMessageProps = {
  message: string;
};

export const FeedbackMessage = ({ message }: FeedbackMessageProps) => {
  return <p className={styles.feedbackMessage}>{message}</p>;
};
