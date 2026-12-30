
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import {
  COLORS,
  RADIUS,
} from '../constants/theme';

export default function Header({
  totalCourses = 0,
  totalCategories = 0,
  totalLessons = 0,
  loading = false,
  error = null,
  onRefresh,
}) {
  const status = loading
    ? 'Đang tải'
    : error
    ? 'Lỗi kết nối'
    : 'API Connected';

  const statusColor = loading
    ? COLORS.warning
    : error
    ? COLORS.error
    : COLORS.success;

  const stats = [
    {
      label: 'Khóa học',
      value: totalCourses,
    },
    {
      label: 'Danh mục',
      value: totalCategories,
    },
    {
      label: 'Bài học',
      value: totalLessons,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.brandRow}>
        <View style={styles.brand}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>K.</Text>
          </View>

          <View>
            <Text style={styles.brandName}>
              KHOI COURSES
            </Text>

            <Text style={styles.brandSubtitle}>
              Personal learning workspace
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={onRefresh}
          disabled={loading}
          activeOpacity={0.7}
          accessibilityLabel="Tải lại khóa học"
        >
          <Text style={styles.refreshIcon}>↻</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      <Text style={styles.greeting}>
        HELLO, KHÔI ✳
      </Text>

      <Text style={styles.heading}>
        Học hôm nay,{'\n'}vững ngày mai.
      </Text>

      <Text style={styles.subtitle}>
        Khám phá kiến thức theo cách của riêng bạn.
      </Text>

      <View style={styles.hero}>
        <View style={styles.heroCircleOne} />
        <View style={styles.heroCircleTwo} />

        <Text style={styles.heroLabel}>
          THE LEARNING COLLECTION
        </Text>

        <Text style={styles.heroTitle}>
          Kiến thức mở lối{'\n'}tương lai.
        </Text>

        <Text style={styles.heroDescription}>
          Một hành trình, nhiều cơ hội.
        </Text>

        <View style={styles.heroTag}>
          <Text style={styles.heroTagText}>
            LEARN • GROW • REPEAT
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        {stats.map((item, index) => (
          <View
            key={item.label}
            style={[
              styles.statCard,
              index < stats.length - 1 &&
                styles.statSpacing,
            ]}
          >
            <Text style={styles.statIndex}>
              0{index + 1}
            </Text>

            <Text style={styles.statValue}>
              {String(item.value).padStart(2, '0')}
            </Text>

            <Text style={styles.statLabel}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.statusRow}>
        <View style={styles.statusGroup}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: statusColor },
            ]}
          />

          <Text
            style={[
              styles.statusText,
              { color: statusColor },
            ]}
          >
            {status}
          </Text>
        </View>

        <Text style={styles.apiLabel}>
          REST API · JSON
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  logo: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
  },

  brandName: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: COLORS.primary,
  },

  brandSubtitle: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 4,
  },

  refreshButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  refreshIcon: {
    fontSize: 26,
    color: COLORS.primary,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  greeting: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    color: COLORS.muted,
    marginBottom: 10,
  },

  heading: {
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 38,
    letterSpacing: -1.4,
    color: COLORS.primary,
  },

  subtitle: {
    fontSize: 13,
    color: COLORS.muted,
    lineHeight: 20,
    marginTop: 9,
    marginBottom: 20,
  },

  hero: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: 23,
    overflow: 'hidden',
  },

  heroCircleOne: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 1,
    borderColor: '#57534E',
    right: -60,
    top: -40,
  },

  heroCircleTwo: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: '#57534E',
    right: -30,
    top: -15,
  },

  heroLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.8,
    color: '#D6D3D1',
    marginBottom: 14,
  },

  heroTitle: {
    fontSize: 27,
    lineHeight: 33,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.6,
  },

  heroDescription: {
    color: '#D6D3D1',
    fontSize: 12,
    marginTop: 10,
  },

  heroTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#44403C',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginTop: 20,
  },

  heroTagText: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1,
    color: '#E7E5E4',
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: 14,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.soft,
    borderRadius: RADIUS.lg,
    padding: 13,
  },

  statSpacing: {
    marginRight: 9,
  },

  statIndex: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.muted,
  },

  statValue: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 9,
  },

  statLabel: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 3,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  statusGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 7,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },

  apiLabel: {
    fontSize: 10,
    letterSpacing: 0.8,
    color: COLORS.muted,
  },
});
