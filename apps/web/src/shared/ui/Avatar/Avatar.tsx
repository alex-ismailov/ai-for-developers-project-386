import { cva, type VariantProps } from 'class-variance-authority';
import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { cn } from '../../lib/classnames';
import { Image, type ImageProps } from '../Image';

const avatarVariants = cva('avatar', {
  variants: {
    status: {
      default: '',
      online: 'avatar-online',
      offline: 'avatar-offline',
      placeholder: 'avatar-placeholder',
    },
  },
  defaultVariants: {
    status: 'default',
  },
});

const avatarImagePx = {
  xs: 32,
  sm: 48,
  md: 64,
  lg: 80,
  xl: 96,
  '2xl': 128,
  '3xl': 144,
  '4xl': 160,
  '5xl': 176,
  '6xl': 192,
  '7xl': 200,
} as const;

export const avatarInnerVariants = cva('relative overflow-hidden', {
  variants: {
    size: {
      xs: 'size-8',
      sm: 'size-12',
      md: 'size-16',
      lg: 'size-20',
      xl: 'size-24',
      '2xl': 'size-32',
      '3xl': 'size-36',
      '4xl': 'size-40',
      '5xl': 'size-44',
      '6xl': 'size-48',
      '7xl': 'size-50',
    },
    rounded: {
      default: 'rounded',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
    mask: {
      none: '',
      heart: 'mask mask-heart',
      squircle: 'mask mask-squircle',
      hexagon2: 'mask mask-hexagon-2',
    },
    ring: {
      none: '',
      primary: 'ring-primary ring-offset-base-100 ring-2 ring-offset-2',
    },
  },
  defaultVariants: {
    size: 'xl',
    rounded: 'default',
    mask: 'none',
    ring: 'none',
  },
});

export interface AvatarProps
  extends
    Omit<ComponentPropsWithoutRef<'div'>, 'children'>,
    VariantProps<typeof avatarVariants>,
    VariantProps<typeof avatarInnerVariants> {
  alt: ImageProps['alt'];
  src: ImageProps['src'];
  imageClassName?: string;
  imageProps?: Omit<ImageProps, 'alt' | 'className' | 'src' | 'fill'>;
  innerClassName?: string;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>((props, ref) => {
  const {
    alt,
    src,
    className,
    imageClassName,
    imageProps,
    innerClassName,
    mask,
    ring,
    rounded,
    size,
    status,
    ...divProps
  } = props;
  const sizePx = avatarImagePx[size ?? 'xl'];

  return (
    <div ref={ref} className={cn(avatarVariants({ status }), className)} {...divProps}>
      <div className={cn(avatarInnerVariants({ size, rounded, mask, ring }), innerClassName)}>
        <Image
          alt={alt}
          src={src}
          className={cn('object-cover', imageClassName)}
          height={sizePx}
          width={sizePx}
          {...imageProps}
        />
      </div>
    </div>
  );
});

Avatar.displayName = 'Avatar';
