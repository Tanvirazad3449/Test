import React from 'react';
import { View } from 'react-native';

export const Spacer = ({ h = 8 }: { h?: number }) => <View style={{ height: h }} />;
