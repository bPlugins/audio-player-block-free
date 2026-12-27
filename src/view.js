import { createRoot } from 'react-dom/client';
import './style.scss';
import Theme from './Components/Common/Theme';
import Style from './Components/Common/Style';

// The id is used in the player's CSS selectors, so an id that is not a plain name is replaced.
const ensureSafeId = (el, index) => {
  if (!/^[A-Za-z][\w-]*$/.test(el.id)) {
    el.id = `bpmpMP3Player-view-${index}`;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const mp3PlayerEls = document.querySelectorAll('.wp-block-bpmp-mp3-player');
  mp3PlayerEls?.forEach((mp3PlayerEl, index) => {
    const dataAttributes = mp3PlayerEl.dataset.attributes;

    if (dataAttributes) {
      try {
        const attributes = JSON.parse(dataAttributes);
        ensureSafeId(mp3PlayerEl, index);

        createRoot(mp3PlayerEl).render(<>
          <Style {...{ attributes, id: mp3PlayerEl.id }} />
          <Theme {...{ attributes }} />
        </>);

        mp3PlayerEl?.removeAttribute('data-attributes');
      } catch (error) {
        console.error('Invalid JSON in data-attributes:', dataAttributes, error);
      }
    } else {
      console.warn('No data-attributes found for', mp3PlayerEl);
    }
  });


});


