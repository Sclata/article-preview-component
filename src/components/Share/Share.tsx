import './Share.css';

const icons: string[] = [
  './images/icon-facebook.svg',
  './images/icon-twitter.svg',
  './images/icon-pinterest.svg',
];

export type ShareProps = {
  title?: string;
  shareIcons?: string[];
  toggleButton?: string;
};

export function Share({
  title = 'SHARE',
  shareIcons = icons,
  toggleButton = './images/icon-share.svg',
}: ShareProps) {
  return (
    <div id='sharePopover' className='share' popover='manual'>
      <div className='share__container'>
        <div className='share__content'>
          <h1 className='share__title'>{title}</h1>
          <div className='share__links'>
            {shareIcons.map((iconPath) => (
              <button key={iconPath} className='share__icon'>
                <img src={iconPath} alt='' />
              </button>
            ))}
          </div>
        </div>
        <button
          className='share__buttoncontainer'
          popoverTarget='sharePopover'
          popoverTargetAction='hide'
        >
          <img className='share__button' src={toggleButton} alt='' />
        </button>
      </div>
      <div className='share__tail'></div>
    </div>
  );
}
