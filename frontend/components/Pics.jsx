
import { Link } from 'react-router-dom'
import './Pics.css'

const Pics = ({ img, title, alt,link }) => {
  return (
    <div className='categoryimagewrapper'>
      <Link to={link}>
      <img src={img} alt={alt || title} loading='lazy' />
      <div className='category-overlay'>
        <span className='category-title'>
          {title} <span className='category-arrow'>→</span>
        </span>
      </div>
      </Link>
    </div>
  )
}

export default Pics