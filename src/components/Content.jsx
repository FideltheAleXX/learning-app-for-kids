import { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './Content.module.css';
import PostCard from './PostCard';

const API_URL = import.meta.env.VITE_API_URL;

export default function Content() {
  const [authors, setAuthors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`${API_URL}/quote`);
        setAuthors(response.data);
      } catch (err) {
        setError('Loading error');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAuthors();
  }, []);

  if (isLoading) return <div className={styles.contentSection}>Loading...</div>;
  if (error)
    return (
      <div className={styles.contentSection}>
        <span className="errorMessage">{error}</span>
      </div>
    );
  return (
    <section className={styles.contentSection}>
      <div className={styles.contentHeader}>
        <button className={styles.contentHeaderBtn}>For you</button>
        <button className={styles.contentHeaderBtn}>Following</button>
      </div>
      {authors.map((author) => (
        <PostCard key={author.id} author={author} />
      ))}
    </section>
  );
}
