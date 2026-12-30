
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  RADIUS,
} from '../constants/theme';

export default function ErrorState({
  message,
  onRetry,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>!</Text>
      </View>

      <Text style={styles.label}>
        CONNECTION INTERRUPTED
      </Text>

      <Text style={styles.title}>
        Không thể tải dữ liệu
      </Text>

      <Text style={styles.description}>
        Đã xảy ra sự cố khi kết nối với
        máy chủ khóa học.
      </Text>

      <View style={styles.errorBox}>
        <Text style={styles.errorLabel}>
          THÔNG TIN LỖI
        </Text>

        <Text style={styles.errorMessage}>
          {message ||
            'Vui lòng kiểm tra kết nối Internet.'}
        </Text>
      </View>

      <View style={styles.guideBox}>
        <Text style={styles.guideTitle}>
          Bạn có thể thử:
        </Text>

        <Text style={styles.guideText}>
          • Kiểm tra kết nối Wi-Fi hoặc 4G/5G.
        </Text>

        <Text style={styles.guideText}>
          • Kiểm tra địa chỉ REST API.
        </Text>

        <Text style={styles.guideText}>
          • Nhấn Thử lại để tải dữ liệu.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.retryButton}
        onPress={onRetry}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Thử tải lại dữ liệu"
      >
        <Text style={styles.retryIcon}>↻</Text>

        <Text style={styles.retryText}>
          Thử lại
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        KHOI COURSES · NETWORK ERROR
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
    backgroundColor: COLORS.errorLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  icon: {
    fontSize: 38,
    fontWeight: '800',
    color: COLORS.error,
  },

  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: COLORS.error,
  },

  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 10,
  },

  description: {
    fontSize: 12,
    lineHeight: 20,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 10,
  },

  errorBox: {
    width: '100%',
    backgroundColor: COLORS.errorLight,
    borderRadius: RADIUS.md,
    padding: 15,
    marginTop: 20,
  },

  errorLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.error,
    marginBottom: 7,
  },

  errorMessage: {
    fontSize: 12,
    lineHeight: 19,
    color: '#991B1B',
  },

  guideBox: {
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    padding: 15,
    marginTop: 12,
  },

  guideTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 8,
  },

  guideText: {
    fontSize: 11,
    lineHeight: 21,
    color: COLORS.muted,
  },

  retryButton: {
    width: '100%',
    minHeight: 50,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  retryIcon: {
    color: '#FFFFFF',
    fontSize: 23,
    marginRight: 9,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  footer: {
    fontSize: 9,
    letterSpacing: 1.3,
    color: COLORS.muted,
    marginTop: 20,
  },
});
