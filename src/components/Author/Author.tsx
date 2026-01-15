import './Author.css';
import { formatDate } from '../../utils/date';

export type AuthorProps = {
  name: string;
  pubDate: Date;
  img: string;
};

export function Author({ name, pubDate, img }: AuthorProps) {
  return (
    <div className='author'>
      <img src={img} alt='' className='author__image' />
      <div className='author__details'>
        <h1 className='author__name'>{name}</h1>
        <h2 className='author__pubdate'>{formatDate(pubDate)}</h2>
      </div>
    </div>
  );
}
