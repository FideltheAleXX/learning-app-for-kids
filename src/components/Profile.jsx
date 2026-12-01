import { FaUserAstronaut, FaCalendarAlt, FaArrowLeft } from 'react-icons/fa';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './Profile.module.css';
import PostCard from './PostCard';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export default function Profile() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [author, setAuthor] = useState(null);
  const [quotes, setQuotes] = useState([]);

  const { tag } = useParams();

  useEffect(() => {
    if (!tag) return;

    const loadProfile = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const authorResponse = await axios.get(`${API_URL}/author/tag/${tag}`);
        const quotesResponse = await axios.get(`${API_URL}/quote`, {
          params: { authorId: authorResponse.data.id, limit: 20, offset: 0 },
        });

        setAuthor(authorResponse.data);
        setQuotes(quotesResponse.data);
      } catch (error) {
        console.error(error);
        setError('Не удалось загрузить профиль');
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, [tag]);

  if (isLoading) {
    return <section className={styles.profileSection}>Loading...</section>;
  }

  if (error) {
    return (
      <section className={styles.profileSection}>
        <div className="errorMessage">{error}</div>
      </section>
    );
  }

  if (!author) {
    return (
      <section className={styles.profileSection}>
        Sorry, but author did not found.
      </section>
    );
  }

  return (
    <section className={styles.profileSection}>
      {/* top panel */}
      <div className={styles.headerBar}>
        <button
          className={styles.backBtn}
          onClick={() => navigate(-1)}
          title="Back"
          type="button"
        >
          <FaArrowLeft size={16} />
        </button>
        <div>
          <div className={styles.headerTitle}>{author.name}</div>
          <div className={styles.headerSubtitle}>{quotes.length} quotes</div>
        </div>
      </div>

      {/* profile`s header */}
      <div className={styles.profileCard}>
        <div className={styles.banner} />

        {/* avatar */}
        <div className={styles.profileHeader}>
          <div className={styles.avatarWrapper}>
            <FaUserAstronaut size={48} />
          </div>
          <button className={styles.actionBtn} type="button">
            Follow
          </button>
        </div>

        {/* info */}
        <div className={styles.profileInfo}>
          <div className={styles.nameBlock}>
            <span className={styles.name}>{author.name}</span>
            <span className={styles.tag}>{author.tag}</span>
          </div>

          <p className={styles.bio}>{author.bio}</p>

          <div className={styles.metaInfo}>
            <FaCalendarAlt size={14} />
            <span>
              Birthday: {new Date(author.birthday).toLocaleDateString()}
            </span>
          </div>

          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>count of </span>
              followers
            </div>
          </div>
        </div>
      </div>

      {/* quotes */}
      <div className={styles.quotesFeed}>
        {quotes.map((quote) => (
          <PostCard key={quote.id} author={quote} />
        ))}
      </div>
    </section>
  );
}
