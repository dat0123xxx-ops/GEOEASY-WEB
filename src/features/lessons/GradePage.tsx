import React, { useState, useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Search,
  ShieldCheck,
  Globe,
  ArrowRight,
  Filter,
  X
} from 'lucide-react';
import { Breadcrumb } from '../../components/ui/Breadcrumb';
import { GradeNoticeBanner } from '../../components/ui/GradeNoticeBanner';
import {
  parseGradeParam,
  getGradeCurriculum,
  getGradesForLevel,
  getGradeNotice,
  getChapterGroupsByGrade
} from '../../utils/curriculum';
import { LEVEL_METADATA } from '../../content/curriculumData';
import { ContentType } from '../../types';
import { isLessonAuthored, getGradeContentStats, getLessonOutlineStatus } from '../../content/contentIndex';
import { getVisualLesson } from '../../content/visualLearning';
import { getEarthModulesForLesson } from '../../content/earthSystems';

function getContentTypeBadge(type: ContentType, lessonNum: number | null, title?: string) {
  const isPractice = title?.toLowerCase().includes('thực hành');
  if (isPractice) {
    return {
      label: lessonNum ? `Thực hành (Bài ${lessonNum})` : 'Thực hành',
      bg: 'bg-[#FEF6EE] text-[#B54708] dark:bg-[#3D2512] dark:text-[#F9BE8B]'
    };
  }

  switch (type) {
    case 'intro':
      return {
        label: 'Bài mở đầu',
        bg: 'bg-[#EBF5FB] text-[#2968aa] dark:bg-[#1B3B59] dark:text-[#99ccf6]'
      };
    case 'general_topic':
      return {
        label: lessonNum ? `Chủ đề chung ${lessonNum}` : 'Chủ đề chung',
        bg: 'bg-[#F2EDFD] text-[#6941C6] dark:bg-[#2A234B] dark:text-[#CBB5F8]'
      };
    case 'standard':
    default:
      return {
        label: lessonNum ? `Bài ${lessonNum < 10 ? `0${lessonNum}` : lessonNum}` : 'Bài học',
        bg: 'bg-[#EAF6F1] text-[#1E7051] dark:bg-[#133527] dark:text-[#78D3AB]'
      };
  }
}

export const GradePage: React.FC = () => {
  const { grade: gradeParam } = useParams<{ grade: string }>();
  const gradeNumber = parseGradeParam(gradeParam);

  const [searchQuery, setSearchQuery] = useState('');

  if (!gradeNumber) {
    return <Navigate to="/404" replace />;
  }

  const curriculum = getGradeCurriculum(gradeNumber);
  const levelMeta = LEVEL_METADATA[curriculum.level];
  const siblingGrades = getGradesForLevel(curriculum.level);
  const gradeNotice = getGradeNotice(curriculum.grade);
  const chapterGroups = getChapterGroupsByGrade(curriculum.grade);

  const contentStats = getGradeContentStats(curriculum.grade);
  const paddedGrade = curriculum.grade < 10 ? `0${curriculum.grade}` : `${curriculum.grade}`;

  // Filter lessons based on search query
  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return chapterGroups;

    return chapterGroups
      .map((group) => {
        const matchingLessons = group.lessons.filter((lesson) => {
          const matchTitle = lesson.title.toLowerCase().includes(q);
          const matchNum = lesson.lessonNumber ? String(lesson.lessonNumber).includes(q) : false;
          const matchGroup = group.title.toLowerCase().includes(q);
          return matchTitle || matchNum || matchGroup;
        });

        return {
          ...group,
          lessons: matchingLessons
        };
      })
      .filter((group) => group.lessons.length > 0);
  }, [chapterGroups, searchQuery]);

  const totalFilteredCount = useMemo(() => {
    return filteredGroups.reduce((acc, g) => acc + g.lessons.length, 0);
  }, [filteredGroups]);

  return (
    <div className="w-full py-8 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="mb-6">
          <Breadcrumb
            items={[
              { label: levelMeta.title, to: `/cap-hoc/${curriculum.level}` },
              { label: `Địa lí Lớp ${curriculum.grade}` }
            ]}
          />
        </div>

        {/* Mandatory Grade Notice for Grades 11 and 12 */}
        {gradeNotice && (
          <div className="mb-8">
            <GradeNoticeBanner notice={gradeNotice} />
          </div>
        )}

        {/* Grade Hero Presentation */}
        <div className="mb-10 sm:mb-12 p-6 sm:p-10 rounded-[28px] bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_8px_30px_rgba(59,83,116,0.06)] relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#367EC7] dark:text-[#79B9F2]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B8FF70]" />
                <span className="uppercase tracking-wider">{levelMeta.title}</span>
                <span aria-hidden="true" className="text-[#607284]">·</span>
                <span className="inline-flex items-center gap-1 text-[#2968aa] dark:text-[#99ccf6]">
                  <ShieldCheck size={13} />
                  Bộ sách {curriculum.bookSeries}
                </span>
                <span aria-hidden="true" className="text-[#607284]">·</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EAF6F1] dark:bg-[#16364a] text-[#1E7051] dark:text-[#78D3AB] font-bold">
                  {curriculum.totalLessons} bài học & chuyên đề
                </span>
              </div>

              <div className="flex items-baseline gap-4">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
                  {curriculum.title}
                </h1>
                <span className="text-4xl sm:text-5xl font-black text-[#367EC7]/30 dark:text-[#79B9F2]/30 select-none">
                  #{paddedGrade}
                </span>
              </div>

              <p className="text-lg font-medium text-[#367EC7] dark:text-[#79B9F2]">
                {curriculum.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#607284] dark:text-[#B1C6D6] leading-relaxed max-w-2xl">
                {curriculum.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-[#607284] dark:text-[#B1C6D6]">
                <div className="font-semibold text-[#3B5374] dark:text-[#E9F4FC]">
                  Lĩnh vực: {curriculum.subjectDomain}
                </div>
                <span aria-hidden="true">·</span>
                <div>Chương trình chuẩn GDPT 2018</div>
              </div>

            </div>

            {/* Right highlight summary */}
            <div className="lg:col-span-4 bg-[#F9FBFA] dark:bg-[#0C1F31] p-6 rounded-2xl border border-[#DDE6EA] dark:border-[#315066] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#367EC7] dark:text-[#79B9F2] flex items-center gap-1.5">
                <Compass size={14} />
                <span>Trọng tâm kiến thức cốt lõi</span>
              </div>
              <ul className="space-y-2 text-xs text-[#607284] dark:text-[#B1C6D6]">
                {curriculum.upcomingHighlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-[#367EC7] dark:text-[#79B9F2] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        <div className="ge-review-promo ge-grade-review-promo"><div><div className="ge-eyebrow">NỘI DUNG & ÔN TẬP LỚP {curriculum.grade}</div><h2>Học từng mục, nắm ý chính, rồi tự kiểm tra.</h2><p>{contentStats.lessons} bài đọc · {contentStats.mcq} câu 4 lựa chọn · {contentStats.cases} cụm dữ kiện đúng–sai. Có chế độ học chi tiết và ghi nhớ nhanh.</p><p>{contentStats.verifiedOutlines??0} dàn ý bài đã đối chiếu SGK điện tử. Mở từng bài để xem nguồn và trạng thái nội dung.</p></div><Link to={`/on-tap?lop=${curriculum.grade}`} className="ge-button ge-button-primary">Ôn giữa kỳ / cuối kỳ<ArrowRight size={16} /></Link></div>
        {/* Curriculum Chapters and Lessons Section */}
        <div className="space-y-8">
          
          {/* Header & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#DDE6EA] dark:border-[#315066]">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
                  Danh mục bài học
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#367EC7]/10 dark:bg-[#79B9F2]/20 text-[#367EC7] dark:text-[#79B9F2] text-xs font-bold">
                  {curriculum.totalLessons} mục
                </span>
              </div>
              <p className="text-sm text-[#607284] dark:text-[#B1C6D6] mt-1">
                Chọn bài để học theo từng mục, ghi nhớ và luyện tập.
              </p>
            </div>
            
            {/* Search Input */}
            <div className="w-full md:w-80 relative">
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#607284] dark:text-[#B1C6D6]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm bài học..."
                  aria-label="Tìm kiếm bài học trong lớp này"
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] text-sm text-[#17202B] dark:text-[#E4EEF6] placeholder:text-[#607284]/60 dark:placeholder:text-[#B1C6D6]/50 focus:outline-none focus:ring-2 focus:ring-[#367EC7] dark:focus:ring-[#79B9F2] transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#607284] hover:text-[#17202B] dark:hover:text-[#E4EEF6]"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Search Result Counter when searching */}
          {searchQuery && (
            <div role="status" aria-live="polite" className="ge-content-switch flex items-center justify-between text-xs text-[#607284] dark:text-[#B1C6D6]">
              <div className="flex items-center gap-1.5 font-medium">
                <Filter size={13} />
                <span>
                  Tìm thấy <strong className="text-[#367EC7] dark:text-[#79B9F2]">{totalFilteredCount}</strong> kết quả cho từ khóa &ldquo;{searchQuery}&rdquo;
                </span>
              </div>
              <button
                onClick={() => setSearchQuery('')}
                className="text-[#367EC7] dark:text-[#79B9F2] hover:underline font-semibold"
              >
                Hiện tất cả bài học
              </button>
            </div>
          )}

          {/* No results empty state */}
          {filteredGroups.length === 0 && (
            <div className="p-10 rounded-2xl bg-white dark:bg-[#152E45] border border-dashed border-[#DDE6EA] dark:border-[#315066] text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#F0F5F8] dark:bg-[#0C1F31] mx-auto flex items-center justify-center text-[#607284] dark:text-[#B1C6D6]">
                <Search size={22} />
              </div>
              <h3 className="text-base font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                Không tìm thấy bài học nào phù hợp
              </h3>
              <p className="text-sm text-[#607284] dark:text-[#B1C6D6] max-w-md mx-auto">
                Không có bài học nào chứa từ khóa &ldquo;{searchQuery}&rdquo;. Hãy thử tìm với từ khóa khác hoặc xóa bộ lọc.
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#367EC7] text-white text-sm font-semibold hover:bg-[#2968aa] transition-colors"
              >
                Xóa tìm kiếm
              </button>
            </div>
          )}

          {/* List of Chapter Groups */}
          {filteredGroups.map((group) => {
            return (
              <div
                key={group.id}
                className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] shadow-[0_4px_24px_rgba(59,83,116,0.04)] space-y-6"
              >
                {/* Group Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#DDE6EA]/70 dark:border-[#315066]/70">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#367EC7] dark:bg-[#79B9F2]" />
                      <h3 className="text-xl sm:text-2xl font-bold text-[#3B5374] dark:text-[#E9F4FC] tracking-tight">
                        {group.title}
                      </h3>
                    </div>
                    {group.isNeutralGroup && (
                      <p className="text-xs text-[#607284] dark:text-[#B1C6D6] italic pl-4">
                        * Tên chương SGK chưa được đối chiếu chính thức, hiển thị trung lập theo danh sách bài học
                      </p>
                    )}
                    {group.isGeneralTopic && (
                      <p className="text-xs text-[#607284] dark:text-[#B1C6D6] italic pl-4">
                        * Chủ đề chung tích hợp liên môn Lịch sử và Địa lí cấp THCS
                      </p>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-[#607284] dark:text-[#B1C6D6] self-start sm:self-auto pl-4 sm:pl-0">
                    {group.lessons.length} bài
                  </div>
                </div>

                {/* Lesson Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.lessons.map((lesson) => {
                    const badge = lesson.catalogRole === 'supplement'
                      ? { label: 'Bài bổ trợ', bg: 'bg-[#EBF5FB] text-[#2968aa] dark:bg-[#1B3B59] dark:text-[#99ccf6]' }
                      : getContentTypeBadge(lesson.contentType, lesson.lessonNumber, lesson.title);
                    const hasEarth3D = lesson.simulationId === 'trai-dat-3d';

                    return (
                      <div
                        key={lesson.id}
                        className={`ge-lift-card group relative rounded-2xl p-5 border flex flex-col justify-between ${
                          hasEarth3D
                            ? 'bg-gradient-to-br from-white via-[#F4F9FD] to-[#E9F4FC] dark:from-[#152E45] dark:via-[#132C42] dark:to-[#0F2436] border-[#367EC7]/40 dark:border-[#79B9F2]/40 shadow-[0_4px_16px_rgba(54,126,199,0.08)] ring-1 ring-[#367EC7]/20'
                            : 'bg-[#F9FBFA] dark:bg-[#0C1F31] border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7]/50 dark:hover:border-[#79B9F2]/50 hover:bg-white dark:hover:bg-[#152E45] shadow-[0_2px_8px_rgba(0,0,0,0.02)]'
                        }`}
                      >
                        <div className="space-y-3">
                          
                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${badge.bg}`}>
                              {badge.label}
                            </span>
                            
                            {hasEarth3D ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#B8FF70] text-[#0C1F31] shadow-xs">
                                <Globe size={12} />
                                Địa cầu 3D
                              </span>
                            ) : (
                              <span className="text-[11px] font-medium text-[#607284] dark:text-[#B1C6D6]">
                                {lesson.catalogRole === 'supplement' ? 'Học liệu bổ trợ' : getLessonOutlineStatus(lesson.id)==='verified_outline' ? 'Đề mục đã đối chiếu SGK' : isLessonAuthored(lesson.id) ? 'Đề mục đang đối chiếu' : 'Đang biên soạn'}
                              </span>
                            )}
                          </div>

                          {/* Lesson Title */}
                          <h4 className="text-base font-bold text-[#3B5374] dark:text-[#E9F4FC] leading-snug group-hover:text-[#367EC7] dark:group-hover:text-[#79B9F2] transition-colors line-clamp-2">
                            {lesson.title}
                          </h4>

                          {/* Lesson Source Footnote */}
                          {getVisualLesson(lesson.id)&&<span className="inline-flex rounded-lg bg-[#EAF6F1] px-2 py-1 text-[10px] font-semibold text-[#1E7051] dark:bg-[#133527] dark:text-[#78D3AB]">Minh họa tương tác</span>}
                          {getEarthModulesForLesson(lesson.id).length>0&&<span className="inline-flex rounded-lg bg-[#E0F0F6] px-2 py-1 text-[10px] font-semibold text-[#2968aa] dark:bg-[#1c3d5a] dark:text-[#99ccf6]">Mô hình 3D theo bài</span>}
                          <div className="text-[11px] text-[#607284]/80 dark:text-[#B1C6D6]/70 truncate">
                            {lesson.sourceUrl ? 'Sách giáo khoa · Kết nối tri thức với cuộc sống' : 'Bài đọc GEOEASY · xem nguồn trong bài'}
                          </div>

                        </div>

                        {/* Bottom Actions */}
                        <div className="pt-4 mt-3 border-t border-[#DDE6EA]/60 dark:border-[#315066]/60 flex items-center justify-between gap-2">
                          
                          <Link
                            to={`/lop/${curriculum.grade}/${lesson.id}`}
                            aria-label={`Xem bài: ${lesson.title}`}
                            className="ge-stretched-link inline-flex items-center gap-1.5 text-xs font-bold text-[#367EC7] dark:text-[#79B9F2] group-hover:underline"
                          >
                            <span>Xem chi tiết</span>
                            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                          </Link>

                          {hasEarth3D && (
                            <Link
                              to="/trai-dat-3d"
                              className="relative z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#367EC7] hover:bg-[#2968aa] text-white dark:bg-[#79B9F2] dark:hover:bg-[#99ccf6] dark:text-[#0C1F31] transition-colors shadow-xs"
                              title="Mở quả địa cầu 3D tương tác"
                            >
                              <Globe size={12} />
                              <span>Mở 3D</span>
                            </Link>
                          )}

                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}

        </div>

        {/* Switch to sibling grades */}
        <div className="mt-14 pt-8 border-t border-[#DDE6EA] dark:border-[#315066]">
          <div className="text-sm font-bold text-[#3B5374] dark:text-[#E9F4FC] mb-4">
            Các khối lớp khác trong {levelMeta.title}:
          </div>
          <div className="flex flex-wrap gap-3">
            {siblingGrades.map((g) => {
              const isCurrent = g === curriculum.grade;
              return (
                <Link
                  key={g}
                  to={`/lop/${g}`}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all min-h-[44px] flex items-center justify-center ${
                    isCurrent
                      ? 'bg-[#367EC7] text-white dark:bg-[#79B9F2] dark:text-[#0C1F31] shadow-sm pointer-events-none'
                      : 'bg-white dark:bg-[#152E45] text-[#3B5374] dark:text-[#E9F4FC] border border-[#DDE6EA] dark:border-[#315066] hover:border-[#367EC7] dark:hover:border-[#79B9F2]'
                  }`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  Lớp {g} {isCurrent && '(Đang xem)'}
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
