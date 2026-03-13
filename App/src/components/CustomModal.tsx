import React from 'react';
import {
  View,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Text,
  ViewStyle,
  Animated,
} from 'react-native';
import { Colors, Spacing, Typography } from '../constants';

interface CustomModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  animationType?: 'none' | 'slide' | 'fade';
  containerStyle?: ViewStyle;
}

const CustomModal = React.memo((props: CustomModalProps) => {
  const {
    visible,
    onClose,
    title,
    children,
    showCloseButton = true,
    animationType = 'fade',
    containerStyle,
  } = props;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: Colors.white,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      maxHeight: '90%',
      paddingBottom: Spacing.lg,
      ...containerStyle,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: Colors.divider,
    },
    title: {
      ...Typography.heading4,
      color: Colors.text,
    },
    closeButton: {
      padding: Spacing.sm,
    },
    closeButtonText: {
      fontSize: 24,
      color: Colors.textSecondary,
    },
    content: {
      paddingHorizontal: Spacing.lg,
      paddingTop: Spacing.md,
    },
  });

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      animationType={animationType}
      transparent={true}
      statusBarTranslucent
    >
      <TouchableOpacity
        style={styles.container}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.modalContent}
          onPress={() => {}}
        >
          {(title || showCloseButton) && (
            <View style={styles.header}>
              <Text style={styles.title}>{title || ''}</Text>
              {showCloseButton && (
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
          <View style={styles.content}>{children}</View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
});

CustomModal.displayName = 'CustomModal';

export default CustomModal;
