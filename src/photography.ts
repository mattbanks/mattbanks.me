import type { ImageMetadata } from 'astro';
import photo01 from './assets/photos/portfolio_2021_01.jpg';
import photo02 from './assets/photos/portfolio_2021_02.jpg';
import photo03 from './assets/photos/portfolio_2021_03.jpg';
import photo04 from './assets/photos/portfolio_2021_04.jpg';
import photo05 from './assets/photos/portfolio_2021_05.jpg';
import photo06 from './assets/photos/portfolio_2021_06.jpg';
import photo07 from './assets/photos/portfolio_2021_07.jpg';
import photo08 from './assets/photos/portfolio_2021_08.jpg';
import photo09 from './assets/photos/portfolio_2021_09.jpg';
import photo10 from './assets/photos/portfolio_2021_10.jpg';
import photo11 from './assets/photos/portfolio_2021_11.jpg';
import photo12 from './assets/photos/portfolio_2021_12.jpg';
import photo13 from './assets/photos/portfolio_2021_13.jpg';
import photo14 from './assets/photos/portfolio_2021_14.jpg';
import photo15 from './assets/photos/portfolio_2021_15.jpg';
import photo16 from './assets/photos/portfolio_2021_16.jpg';
import photo17 from './assets/photos/portfolio_2021_17.jpg';
import photo18 from './assets/photos/portfolio_2021_18.jpg';
import photo19 from './assets/photos/portfolio_2021_19.jpg';
import photo20 from './assets/photos/portfolio_2021_20.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export const photos: Photo[] = [
  {
    src: photo05,
    alt: 'Waves wash onto a beach below a row of houses under a cloudy sky.',
  },
  {
    src: photo03,
    alt: 'Sunbeams cut through mist above a forest waterfall.',
  },
  {
    src: photo11,
    alt: 'A heron stands on a branch above still water.',
  },
  {
    src: photo02,
    alt: 'A pianist sings at a grand piano under purple stage lights.',
  },
  {
    src: photo08,
    alt: 'Racehorses break from the starting gate at Saratoga Race Course.',
  },
  {
    src: photo13,
    alt: 'A band of orange sunset glows beneath storm clouds between dark tree lines.',
  },
  {
    src: photo07,
    alt: 'A fire tower rises at the end of a trail framed by trees.',
  },
  {
    src: photo19,
    alt: 'A bartender strains a cocktail from a mixing glass into a small glass.',
  },
  {
    src: photo01,
    alt: 'A narrow waterfall drops behind a broad rock above rushing water.',
  },
  {
    src: photo04,
    alt: 'Autumn foliage frames a lakeside town and the hills beyond it.',
  },
  {
    src: photo06,
    alt: 'A wooden boardwalk curves along the edge of a pond.',
  },
  {
    src: photo09,
    alt: 'A bird of prey perches on a wooden railing among green leaves.',
  },
  {
    src: photo10,
    alt: 'Red and gold treetops overlook a lake and a distant mountain range.',
  },
  {
    src: photo12,
    alt: 'A barista pulls espresso into a glass cup.',
  },
  {
    src: photo14,
    alt: 'A drink is poured from a small pitcher into a stemmed glass at a bar.',
  },
  {
    src: photo15,
    alt: 'An orange life ring hangs from a post on a dock above choppy water.',
  },
  {
    src: photo16,
    alt: 'A line of sea foam crosses wet sand reflecting the sun.',
  },
  {
    src: photo17,
    alt: 'A musician plays keys beside a microphone under green stage lights.',
  },
  {
    src: photo18,
    alt: 'Golden foliage frames a lake below a wooded mountainside.',
  },
  {
    src: photo20,
    alt: 'A deer stands on porch steps beside a wooden swing.',
  },
];
