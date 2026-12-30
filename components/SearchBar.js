
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  RADIUS,
} from '../constants/theme';

export default function SearchBar({
  value = '',
  onChangeText,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        TÌM KIẾM KHÓA HỌC
      </Text>

      <View
        style={[
          styles.searchBox,
          focused && styles.focused,
        ]}
      >
        <View style={styles.iconContainer}>
          <View style={styles.searchCircle} />
          <View style={styles.searchHandle} />
        </View>

        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder="Bạn muốn học gì hôm nay?"
          placeholderTextColor={COLORS.muted}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel="Tìm kiếm khóa học"
        />

        {value.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => onChangeText('')}
            activeOpacity={0.7}
            accessibilityLabel="Xóa từ khóa"
            accessibilityRole="button"
          >
            <Text style={styles.clearText}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.hint}>
        Tìm theo tên khóa học, mô tả hoặc giảng viên.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },

  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    color: COLORS.muted,
    marginBottom: 9,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: 15,
    minHeight: 54,
  },

  focused: {
    borderColor: COLORS.primary,
  },

  iconContainer: {
    width: 23,
    height: 23,
    marginRight: 10,
  },

  searchCircle: {
    width: 15,
    height: 15,
    borderWidth: 2,
    borderColor: COLORS.muted,
    borderRadius: 10,
    position: 'absolute',
    top: 2,
    left: 2,
  },

  searchHandle: {
    width: 8,
    height: 2,
    backgroundColor: COLORS.muted,
    position: 'absolute',
    top: 17,
    left: 14,
    transform: [{ rotate: '45deg' }],
    borderRadius: 2,
  },

  input: {
    flex: 1,
    fontSize: 13,
    color: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 0,
  },

  clearButton: {
    width: 27,
    height: 27,
    backgroundColor: COLORS.soft,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 7,
  },

  clearText: {
    fontSize: 20,
    lineHeight: 23,
    color: COLORS.secondary,
  },

  hint: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 8,
    lineHeight: 15,
  },
});
