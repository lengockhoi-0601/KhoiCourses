
import { API_URL } from '../constants/api';

export const fetchCourses = async () => {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 15000);

  try {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Không thể tải khóa học (HTTP ${response.status}).`
      );
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error('Dữ liệu API không đúng định dạng.');
    }

    return data.map((course, index) => ({
      id: String(course.id ?? index + 1),
      title: course.title || 'Khóa học chưa có tên',
      description:
        course.description || 'Chưa có mô tả.',
      instructor:
        course.instructor || 'Chưa cập nhật',
      category: course.category || 'Khác',
      duration: course.duration || 'Chưa cập nhật',
      level: course.level || 'Cơ bản',
      lessons: Number(course.lessons) || 0,
      rating: Number(course.rating) || 0,
    }));
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(
        'Kết nối quá thời gian. Vui lòng thử lại.'
      );
    }

    if (error instanceof TypeError) {
      throw new Error(
        'Không thể kết nối mạng. Vui lòng kiểm tra Internet và thử lại.'
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
};
