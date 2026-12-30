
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

export default function EmptyState({
  searchQuery = '',
  selectedCategory = 'Tất cả',
  onReset,
  onRetry,
  isEmptyData = false,
}) {
  const hasFilter =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'Tất cả';

  const title = isEmptyData
    ? 'Chưa có khóa học'
    : 'Không tìm thấy khóa học';

  const description = isEmptyData
    ? 'Máy chủ hiện chưa cung cấp khóa học nào. Bạn có thể tải lại dữ liệu.'
    : 'Không có khóa học phù hợp với từ khóa hoặc danh mục bạn đã chọn.';

  return (
    <View style={styles.container}>
      <View style={styles.iconBox}>
        <Text style={styles.icon}>⌕</Text>
      </View>

      <Text style={styles.label}>
        {isEmptyData
          ? 'EMPTY COLLECTION'
          : 'NO RESULTS FOUND'}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.description}>
        {description}
      </Text>

      {!isEmptyData && hasFilter && (
        <View style={styles.filterBox}>
          <Text style={styles.filterLabel}>
            BỘ LỌC HIỆN TẠI
          </Text>

          {searchQuery.trim().length > 0 && (
            <Text style={styles.filterText}>
              Từ khóa: "{searchQuery}"
            </Text>
          )}

          <Text style={styles.filterText}>
            Danh mục: {selectedCategory}
          </Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={isEmptyData ? onRetry : onReset}
        activeOpacity={0.8}
        accessibilityRole="button"
      >
        <Text style={styles.buttonText}>
          {isEmptyData
            ? '↻  Tải lại dữ liệu'
            : '×  Xóa bộ lọc'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        KEEP EXPLORING · KHOI COURSES
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xl,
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

  icon: {
    fontSize: 45,
    color: COLORS.secondary,
  },

  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.7,
    color: COLORS.muted,
  },

  title: {
    fontSize: 21,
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

  filterBox: {
    width: '100%',
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md,
    padding: 15,
    marginTop: 20,
  },

  filterLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.muted,
    marginBottom: 8,
  },

  filterText: {
    fontSize: 12,
    lineHeight: 21,
    color: COLORS.secondary,
  },

  button: {
    width: '100%',
    minHeight: 48,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  buttonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  footer: {
    fontSize: 9,
    letterSpacing: 1.3,
    color: COLORS.muted,
    marginTop: 20,
  },
});
