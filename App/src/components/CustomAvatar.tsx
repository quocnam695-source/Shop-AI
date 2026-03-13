import React from 'react';
import { View, Image, StyleSheet, ViewStyle } from 'react-native';
import { Spacing, BorderRadius } from '../constants';

interface CustomAvatarProps {
  source?: { uri: string };
  initials?: string;
  size?: 'small' | 'medium' | 'large';
  style?: ViewStyle;
  backgroundColor?: string;
  textColor?: string;
}

const CustomAvatar = React.memo((props: CustomAvatarProps) => {
  const {
    source,
    initials,
    size = 'medium',
    style,
    backgroundColor = '#FF6B35',
    textColor = '#FFFFFF',
  } = props;

  const getSizeStyles = (s: string) => {
    switch (s) {
      case 'small':
        return { width: 32, height: 32, fontSize: 12 };
      case 'large':
        return { width: 64, height: 64, fontSize: 20 };
      default:
        return { width: 48, height: 48, fontSize: 16 };
    }
  };

  const sizeConfig = getSizeStyles(size);

  const styles = StyleSheet.create({
    avatar: {
      width: sizeConfig.width,
      height: sizeConfig.height,
      borderRadius: sizeConfig.width / 2,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    text: {
      fontSize: sizeConfig.fontSize,
      fontWeight: '600',
      color: textColor,
    },
  });

  return (
    <View style={[styles.avatar, style]}>
      {source ? (
        <Image source={source} style={styles.image} />
      ) : (
        <React.Fragment>{/* Initials text will be added as needed */}</React.Fragment>
      )}
    </View>
  );
});

CustomAvatar.displayName = 'CustomAvatar';

export default CustomAvatar;
