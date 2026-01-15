import './Preview.css';
import { Author } from '../Author/Author';
import { Share } from '../Share/Share';

type PreviewProps = {
  heroImage: string;
  title: string;
  description: string;
  authName: string;
  pubDate: Date;
  authPic: string;
};

export function Preview({
  heroImage,
  title,
  description,
  authName,
  pubDate,
  authPic,
}: PreviewProps) {
  return (
    <>
      <div className='preview'>
        <img className='preview__hero' src={heroImage} alt='' />
        <div className='preview__content'>
          <div className='preview__header'>
            <h1 className='preview__title'>{title}</h1>
            <p className='preview__description'>{description}</p>
          </div>
          <div className='preview__footer'>
            <Author name={authName} pubDate={pubDate} img={authPic}></Author>
            <button popoverTarget='sharePopover' popoverTargetAction='toggle'>
              <img
                className='share__button'
                src='src/assets/images/icon-share.svg'
                alt=''
              />
            </button>
          </div>
        </div>
        <Share></Share>
      </div>
    </>
  );
}
