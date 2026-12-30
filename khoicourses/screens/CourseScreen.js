
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef,
} from 'react';

import {
  View,
  Text,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import CourseCard from '../components/CourseCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

import { fetchCourses } from '../services/courseApi';
import { COLORS, RADIUS } from '../constants/theme';

const normalizeText = (text = '') => {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
};

export default function CourseScreen() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState('Tất cả');

  const [lastUpdated, setLastUpdated] = useState(null);

  const requestId = useRef(0);

  const loadCourses = useCallback(
    async (isRefresh = false) => {
      const currentRequest = ++requestId.current;

      setError(null);
      setLoading(!isRefresh);
      setRefreshing(isRefresh);

      try {
        const data = await fetchCourses();

        if (currentRequest !== requestId.current) {
          return;
        }

        setCourses(data);
        setLastUpdated(new Date());

        setSelectedCategory((previous) => {
          if (
            previous === 'Tất cả' ||
            data.some(
              (course) => course.category === previous
            )
          ) {
            return previous;
          }

          return 'Tất cả';
        });
      } catch (err) {
        if (currentRequest !== requestId.current) {
          return;
        }

        setError(
          err.message ||
            'Đã xảy ra lỗi khi tải khóa học.'
        );
      } finally {
        if (currentRequest === requestId.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    loadCourses();

    return () => {
      requestId.current += 1;
    };
  }, [loadCourses]);

  const categories = useMemo(() => {
    return [
      ...new Set(
        courses.map((course) => course.category)
      ),
    ];
  }, [courses]);

  const totalLessons = useMemo(() => {
    return courses.reduce(
      (total, course) => total + course.lessons,
      0
    );
  }, [courses]);

  const filteredCourses = useMemo(() => {
    const keyword = normalizeText(searchQuery);

    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === 'Tất cả' ||
        course.category === selectedCategory;

      const searchableText = normalizeText(
        [
          course.title,
          course.description,
          course.instructor,
          course.category,
        ].join(' ')
      );

      const matchesSearch =
        searchableText.includes(keyword);

      return matchesCategory && matchesSearch;
    });
  }, [courses, searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Tất cả');
  };

  const handleRefresh = useCallback(() => {
    loadCourses(true);
  }, [loadCourses]);

  const renderHeader = () => (
    <View>
      <Header
        totalCourses={courses.length}
        totalCategories={categories.length}
        totalLessons={totalLessons}
        loading={loading || refreshing}
        error={error}
        onRefresh={handleRefresh}
      />

      {!loading && !error && (
        <>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            courses={courses}
          />

          <View style={styles.sectionHeader}>
            <View style={styles.sectionContent}>
              <Text style={styles.sectionLabel}>
                EXPLORE & LEARN
              </Text>

              <Text style={styles.sectionTitle}>
                Danh sách khóa học
              </Text>
            </View>

            <View style={styles.resultBadge}>
              <Text style={styles.resultText}>
                {filteredCourses.length} kết quả
              </Text>
            </View>
          </View>

          {(searchQuery.trim() !== '' ||
            selectedCategory !== 'Tất cả') && (
            <View style={styles.filterRow}>
              <Text style={styles.filterText}>
                Đang áp dụng bộ lọc
              </Text>

              <TouchableOpacity
                onPress={resetFilters}
                activeOpacity={0.7}
              >
                <Text style={styles.resetText}>
                  Xóa tất cả ×
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </>
      )}
    </View>
  );

  const renderEmpty = () => {
    if (loading) {
      return <LoadingState />;
    }

    if (error) {
      return (
        <ErrorState
          message={error}
          onRetry={() => loadCourses()}
        />
      );
    }

    return (
      <EmptyState
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        isEmptyData={courses.length === 0}
        onReset={resetFilters}
        onRetry={() => loadCourses()}
      />
    );
  };

  const renderFooter = () => (
    <View style={styles.footer}>
      {!loading && !error && lastUpdated && (
        <View style={styles.updateBox}>
          <View style={styles.statusDot} />

          <Text style={styles.updateText}>
            Cập nhật lúc{' '}
            {lastUpdated.toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
            })}
          </Text>
        </View>
      )}

      <View style={styles.footerDivider} />

      <View style={styles.footerLogo}>
        <Text style={styles.footerLogoText}>
          K.
        </Text>
      </View>

      <Text style={styles.footerBrand}>
        KHOI COURSES
      </Text>

      <Text style={styles.footerSlogan}>
        Learn today. Lead tomorrow.
      </Text>

      <Text style={styles.footerAuthor}>
        Designed by Lê Ngọc Khôi
      </Text>

      <Text style={styles.footerStudent}>
        CDCNTT18B16 · TH02 · 2026
      </Text>

      <Text style={styles.footerTech}>
        REACT NATIVE · EXPO · REST API
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={
          loading || error ? [] : filteredCourses
        }
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CourseCard course={item} />
        )}
        ListHeaderComponent={renderHeader()}
        ListEmptyComponent={renderEmpty()}
        ListFooterComponent={renderFooter()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  sectionContent: {
    flex: 1,
    marginRight: 8,
  },

  sectionLabel: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: COLORS.muted,
    marginBottom: 6,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: COLORS.primary,
  },

  resultBadge: {
    backgroundColor: COLORS.soft,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: RADIUS.full,
  },

  resultText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.secondary,
  },

  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    backgroundColor: COLORS.soft,
    borderRadius: RADIUS.md,
    padding: 12,
  },

  filterText: {
    fontSize: 11,
    color: COLORS.muted,
  },

  resetText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.primary,
  },

  footer: {
    alignItems: 'center',
    paddingTop: 15,
    paddingBottom: 20,
  },

  updateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 7,
  },

  updateText: {
    fontSize: 11,
    color: COLORS.success,
  },

  footerDivider: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 25,
  },

  footerLogo: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  footerLogoText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  footerBrand: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    color: COLORS.primary,
  },

  footerSlogan: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 7,
    marginBottom: 16,
  },

  footerAuthor: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.secondary,
  },

  footerStudent: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 6,
  },

  footerTech: {
    fontSize: 9,
    letterSpacing: 1.2,
    color: COLORS.muted,
    marginTop: 17,
  },
});
