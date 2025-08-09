import React from 'react';
import { Image, ImageProps } from 'react-native';

// Thin wrapper in case you want caching or placeholders later
export const RemoteImage: React.FC<ImageProps> = (p) => <Image {...p} />;
