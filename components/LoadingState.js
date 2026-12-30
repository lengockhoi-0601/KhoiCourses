
import React from 'react';

import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  RADIUS,
} from '../constants/theme';

export default function LoadingState() {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.label}>
        CONNECTING TO API
      </Text>

      <Text style={styles.title}>
        Đang tải khóa học...
      </Text>

      <Text style={styles.description}>
        Khoi Courses đang kết nối với máy chủ
        để cập nhật danh sách khóa học mới nhất.
      </Text>

      <View style={styles.divider} />

      {[1, 2, 3].map((item) => (
        <View key={item} style={styles.skeleton}>
          <View style={styles.skeletonIcon} />

          <View style={styles.skeletonContent}>
            <View style={styles.skeletonTitle} />
            <View style={styles.skeletonText} />
            <View style={styles.skeletonShort} />
          </View>
        </View>
      ))}

      <Text style={styles.footer}>
        FETCH API · REST · JSON
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },

  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: COLORS.soft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  label: {
    fontSize: 10,
    letterSpacing: 1.8,
    fontWeight: '700',
    color: COLORS.muted,
  },

  title: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 10,
    textAlign: 'center',
  },

  description: {
    fontSize: 12,
    lineHeight: 20,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 10,
  },

  divider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 24,
  },

  skeleton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.lg,
    padding: 14,
    marginBottom: 10,
  },

  skeletonIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.border,
    marginRight: 12,
  },

  skeletonContent: {
    flex: 1,
  },

  skeletonTitle: {
    width: '85%',
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.border,
    marginBottom: 8,
  },

  skeletonText: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.soft,
    marginBottom: 6,
  },

  skeletonShort: {
    width: '55%',
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.soft,
  },

  footer: {
    fontSize: 9,
    letterSpacing: 1.5,
    color: COLORS.muted,
    marginTop: 15,
  },
});
