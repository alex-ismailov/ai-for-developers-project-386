import NextImage from 'next/image';
import type { ComponentProps } from 'react';

export type ImageProps = ComponentProps<typeof NextImage>;

export const Image = (props: ImageProps) => {
  return <NextImage {...props} />;
};
