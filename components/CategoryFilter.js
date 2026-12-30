
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  RADIUS,
} from '../constants/theme';

const CATEGORY_ICONS = {
  'Tất cả': '▦',
  'Lập trình': '</>',
  'Thiết kế': '✳',
  'Dữ liệu': '▤',
  'Công cụ': '⌘',
};

export default function CategoryFilter({
  categories = [],
  selectedCategory = 'Tất cả',
  onSelectCategory,
  courses = [],
}) {
  const allCategories = [
    'Tất cả',
    ...categories.filter(
      (category) => category !== 'Tất cả'
    ),
  ];

  const getCount = (category) => {
    if (category === 'Tất cả') {
      return courses.length;
    }

    return courses.filter(
      (course) => course.category === category
    ).length;
  };

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <Text style={styles.label}>
          DANH MỤC KHÓA HỌC
        </Text>

        <Text style={styles.total}>
          {allCategories.length - 1} danh mục
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {allCategories.map((category) => {
          const active =
            selectedCategory === category;

          return (
            <TouchableOpacity
              key={category}
              style={[
                styles.chip,
                active && styles.activeChip,
              ]}
              onPress={() =>
                onSelectCategory(category)
              }
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityState={{
                selected: active,
              }}
            >
              <Text
                style={[
                  styles.icon,
                  active && styles.activeText,
                ]}
              >
                {CATEGORY_ICONS[category] || '✦'}
              </Text>

              <Text
                style={[
                  styles.chipText,
                  active && styles.activeText,
                ]}
              >
                {category}
              </Text>

              <View
                style={[
                  styles.countBox,
                  active && styles.activeCountBox,
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    active && styles.activeText,
                  ]}
                >
                  {getCount(category)}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },

  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },

  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    color: COLORS.muted,
  },

  total: {
    fontSize: 10,
    color: COLORS.muted,
  },

  scrollContent: {
    paddingRight: 4,
    paddingBottom: 3,
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 8,
  },

  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  icon: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.secondary,
    marginRight: 6,
  },

  chipText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.secondary,
  },

  activeText: {
    color: '#FFFFFF',
  },

  countBox: {
    backgroundColor: COLORS.soft,
    minWidth: 20,
    height: 20,
    paddingHorizontal: 5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 7,
  },

  activeCountBox: {
    backgroundColor: '#57534E',
  },

  countText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.secondary,
  },
});
