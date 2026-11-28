import { srcSet, url } from '../../utils/paths';
import Diagram from './Diagram';

export default function ProjectVisual({ visual, sizes, priority = false }) {
  if (visual.type === 'diagram') return <Diagram id={visual.id} />;

  return (
    <img
      className="photo"
      src={url(visual.src)}
      srcSet={srcSet(visual.srcSet)}
      sizes={sizes}
      width={visual.width}
      height={visual.height}
      alt={visual.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
