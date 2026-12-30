
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  RADIUS,
  CATEGORY_COLORS,
} from '../constants/theme';

const CATEGORY_ICONS = {
  'Lập trình': '</>',
  'Thiết kế': '✳',
  'Dữ liệu': '▤',
  'Công cụ': '⌘',
};

export default function CourseCard({ course }) {
  const [expanded, setExpanded] = useState(false);

  const categoryColor =
    CATEGORY_COLORS[course.category] || COLORS.soft;

  const categoryIcon =
    CATEGORY_ICONS[course.category] || '✦';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: categoryColor },
          ]}
        >
          <Text style={styles.categoryIcon}>
            {categoryIcon}
          </Text>
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.category}>
            {course.category.toUpperCase()}
          </Text>

          <Text style={styles.title}>
            {course.title}
          </Text>

          <Text style={styles.instructor}>
            {course.instructor}
          </Text>
        </View>

        <View style={styles.ratingBox}>
          <Text style={styles.star}>★</Text>

          <Text style={styles.rating}>
            {course.rating.toFixed(1)}
          </Text>
        </View>
      </View>

      <Text
        style={styles.description}
        numberOfLines={expanded ? undefined : 2}
      >
        {course.description}
      </Text>

      <View style={styles.tags}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>
            {course.level}
          </Text>
        </View>

        <View
          style={[
            styles.tag,
            { backgroundColor: categoryColor },
          ]}
        >
          <Text style={styles.tagText}>
            {course.category}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.bottomRow}>
        <View style={styles.metaGroup}>
          <Text style={styles.metaIcon}>◷</Text>

          <Text style={styles.metaText}>
            {course.duration}
          </Text>
        </View>

        <View style={styles.metaGroup}>
          <Text style={styles.metaIcon}>▤</Text>

          <Text style={styles.metaText}>
            {course.lessons} bài
          </Text>
        </View>

        <TouchableOpacity
          style={styles.detailButton}
          onPress={() => setExpanded(!expanded)}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityState={{ expanded }}
        >
          <Text style={styles.detailText}>
            {expanded ? 'Thu gọn ↑' : 'Chi tiết →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xl,
    padding: 16,
    marginBottom: 12,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  iconBox: {
    width: 53,
    height: 53,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  categoryIcon: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.secondary,
  },

  titleContainer: {
    flex: 1,
  },

  category: {
    fontSize: 9,
    letterSpacing: 1.2,
    fontWeight: '700',
    color: COLORS.muted,
    marginBottom: 5,
  },

  title: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
    lineHeight: 21,
  },

  instructor: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F3E7',
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 8,
    marginLeft: 5,
  },

  star: {
    color: COLORS.warning,
    fontSize: 12,
    marginRight: 3,
  },

  rating: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },

  description: {
    color: COLORS.secondary,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 15,
  },

  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },

  tag: {
    backgroundColor: COLORS.soft,
    borderRadius: RADIUS.full,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 7,
    marginBottom: 4,
  },

  tagText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.secondary,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 13,
  },

  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  metaGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },

  metaIcon: {
    color: COLORS.muted,
    fontSize: 14,
    marginRight: 4,
  },

  metaText: {
    fontSize: 11,
    color: COLORS.muted,
  },

  detailButton: {
    marginLeft: 'auto',
    paddingVertical: 5,
    paddingLeft: 4,
  },

  detailText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
