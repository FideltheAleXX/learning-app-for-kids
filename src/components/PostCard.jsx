import styles from './PostCard.module.css';
import {
  FaUserAstronaut,
  FaRegHeart,
  FaHeart,
  FaBookmark,
} from 'react-icons/fa';
import { FcStatistics } from 'react-icons/fc';
import { SlUserFollow } from 'react-icons/sl';

export default function PostCard({ author }) {
  return (
    <article className={styles.postCard}>
      <div className={styles.avatar}>
        <FaUserAstronaut size={32} />
      </div>
      <div className={styles.post}>
        <div className={styles.top}>
          <div className={styles.leftUp}>
            <div>{author.author.name}</div>
            <div className={styles.tag}>{author.author.tag}</div>
            <span>·</span>
            <div className={styles.time}>
              {new Date(author.createdAt).toLocaleString()}
            </div>
          </div>
          <div>
            <SlUserFollow />
          </div>
        </div>
        <div className={styles.textOfCard}>
          {author.quote} (c) {author.book.title}
        </div>
        <div className={styles.bottom}>
          <div>
            <FaRegHeart /> <FaHeart />
          </div>
          <div>
            <FcStatistics />
          </div>
          <div>
            <FaBookmark />
          </div>
        </div>
      </div>
    </article>
  );
}
