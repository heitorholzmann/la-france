import HeroSlide from "./slides/HeroSlide";
import InfoSlide from "./slides/InfoSlide";
import FoodSlide from "./slides/FoodSlide";
import MusicSlide from "./slides/MusicSlide";
import ListSlide from "./slides/ListSlide";
import QuoteSlide from "./slides/QuoteSlide";
import ColumnsSlide from "./slides/ColumnsSlide";
import ColumnsThreeSlide from "./slides/ColumnsThreeSlide";
import TimelineSlide from "./slides/TimelineSlide";

const REGISTRY = {
  hero: HeroSlide,
  info: InfoSlide,
  food: FoodSlide,
  music: MusicSlide,
  list: ListSlide,
  quote: QuoteSlide,
  columns: ColumnsSlide,
  "columns-three": ColumnsThreeSlide,
  timeline: TimelineSlide,
};

export const SlideRenderer = ({ slide }) => {
  const Component = REGISTRY[slide.type];
  if (!Component) return null;
  return <Component slide={slide} />;
};

export default SlideRenderer;
