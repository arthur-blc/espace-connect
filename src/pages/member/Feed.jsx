import { useState } from 'react'
import { posts, members } from '../../data/mockData'
import styles from './Feed.module.css'

function Feed() {
  const [feedPosts, setFeedPosts] = useState(posts)
  const [newPost, setNewPost] = useState('')

  const toggleLike = (id) => {
    setFeedPosts(prev => prev.map(p =>
      p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
    ))
  }

  const handlePost = () => {
    if (!newPost.trim()) return
    setFeedPosts(prev => [{
      id: `p${Date.now()}`,
      authorId: '2',
      authorName: 'Thomas Dupont',
      authorRole: 'Développeur Full-Stack',
      content: newPost,
      createdAt: new Date().toISOString(),
      likes: 0,
      liked: false,
      comments: [],
    }, ...prev])
    setNewPost('')
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Feed</h1>
        <p>Restez connectés avec votre communauté</p>
      </div>

      <div className={styles.newPost}>
        <div className={styles.avatar}>T</div>
        <div className={styles.newPostInput}>
          <textarea
            placeholder="Partagez quelque chose avec la communauté..."
            value={newPost}
            onChange={e => setNewPost(e.target.value)}
            className={styles.textarea}
            rows={2}
          />
          <div className={styles.newPostFooter}>
            <button className={styles.postBtn} onClick={handlePost}>
              Publier
            </button>
          </div>
        </div>
      </div>

      <div className={styles.posts}>
        {feedPosts.map(post => (
          <div key={post.id} className={styles.post}>
            <div className={styles.postHeader}>
              <div className={styles.postAvatar}>
                {post.authorName.charAt(0)}
              </div>
              <div>
                <p className={styles.postAuthor}>{post.authorName}</p>
                <p className={styles.postRole}>{post.authorRole}</p>
              </div>
              <span className={styles.postDate}>{formatDate(post.createdAt)}</span>
            </div>

            <p className={styles.postContent}>{post.content}</p>

            <div className={styles.postActions}>
              <button
                className={`${styles.actionBtn} ${post.liked ? styles.liked : ''}`}
                onClick={() => toggleLike(post.id)}
              >
                {post.liked ? '❤️' : '🤍'} {post.likes}
              </button>
              <span className={styles.commentCount}>
                💬 {post.comments.length}
              </span>
            </div>

            {post.comments.length > 0 && (
              <div className={styles.comments}>
                {post.comments.map(comment => (
                  <div key={comment.id} className={styles.comment}>
                    <div className={styles.commentAvatar}>
                      {comment.authorName.charAt(0)}
                    </div>
                    <div className={styles.commentBody}>
                      <p className={styles.commentAuthor}>{comment.authorName}</p>
                      <p className={styles.commentContent}>{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Feed