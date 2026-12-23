import React, { useState, useMemo, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  Search,
  ShieldCheck,
  Globe,
  Box,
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
import { hasVisualLesson } from '../../content/visualLearningIndex';
import { getLessonThreeDLinks } from '../../content/lessonThreeDLinks';
import { getLessonCardBackground, LESSON_CARD_CREDITS_URL } from '../../content/lessonCardBackgrounds';
import { getTextbookCurriculumPath } from '../../utils/textbookCurriculumPath';

function getContentTypeBadge(type: ContentType, lessonNum: number | null, title?: string) {
  const isPractice = title?.toLowerCase().includes('thực hành');
  if (isPractice) {
    return {
      label: lessonNum ? `Thực hành (Bài ${lessonNum})` : 'Thực hành',
      bg: 'ge-grade-badge'
    };
  }

  switch (type) {
    case 'intro':
      return {
        label: 'Bài mở đầu',
        bg: 'ge-grade-badge'
      };
    case 'general_topic':
      return {
        label: lessonNum ? `Chủ đề chung ${lessonNum}` : 'Chủ đề chung',
        bg: 'ge-grade-badge'
      };
    case 'standard':
    default:
      return {
        label: lessonNum ? `Bài ${lessonNum < 10 ? `0${lessonNum}` : lessonNum}` : 'Bài học',
        bg: 'ge-grade-badge'
      };
  }
}

export const GradePage: React.FC = () => {
  const { grade: gradeParam } = useParams<{ grade: string }>();
  const gradeNumber = parseGradeParam(gradeParam);

  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const clearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus({ preventScroll: true });
  };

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
    <div className="ge-grade-page ge-mono-inner w-full py-8 sm:py-12 lg:py-16">
      <div className="ge-mono-wrap">
        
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
        <div className="ge-inner-intro ge-grade-intro">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--color-primary)]">
                <span className="w-2.5 h-2.5 rounded-[var(--ge-radius-control)] bg-[var(--color-accent-lime)]" />
                <span className="uppercase tracking-wider">{levelMeta.title}</span>
                <span aria-hidden="true" className="text-[var(--color-muted)]">·</span>
                <span className="inline-flex items-center gap-1 text-[var(--color-primary-hover)]">
                  <ShieldCheck size={13} />
                  Bộ sách {curriculum.bookSeries}
                </span>
                <span aria-hidden="true" className="text-[var(--color-muted)]">·</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--ge-radius-control)] bg-[var(--color-mist)] text-[var(--color-heading)] dark:text-[var(--color-heading)] font-bold">
                  {curriculum.totalLessons} bài học & chuyên đề
                </span>
              </div>

              <div className="flex items-baseline gap-4">
                <h1 className="ge-inner-title">
                  {curriculum.title}
                </h1>
                <span className="text-4xl sm:text-5xl font-black text-[var(--color-primary)]/30 select-none">
                  #{paddedGrade}
                </span>
              </div>

              <p className="text-lg font-medium text-[var(--color-primary)]">
                {curriculum.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[var(--color-muted)] leading-relaxed max-w-2xl">
                {curriculum.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-[var(--color-muted)]">
                <div className="font-semibold text-[var(--color-heading)]">
                  Lĩnh vực: {curriculum.subjectDomain}
                </div>
                <span aria-hidden="true">·</span>
                <div>Chương trình chuẩn GDPT 2018</div>
              </div>

            </div>

            {/* Right highlight summary */}
            <div className="lg:col-span-4 bg-[var(--color-bg)] p-6 rounded-[var(--ge-radius-control)] border border-[var(--color-border)] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] flex items-center gap-1.5">
                <Compass size={14} />
                <span>Trọng tâm kiến thức cốt lõi</span>
              </div>
              <ul className="space-y-2 text-xs text-[var(--color-muted)]">
                {curriculum.upcomingHighlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        <div className="ge-review-promo ge-grade-review-promo"><div><div className="ge-eyebrow">NỘI DUNG & ÔN TẬP LỚP {curriculum.grade}</div><h2>Học từng mục, nắm ý chính, rồi tự kiểm tra.</h2><p>{contentStats.lessons} bài đọc · {contentStats.mcq} câu 4 lựa chọn · {contentStats.cases} cụm dữ kiện đúng–sai. Kiến thức theo đề mục SGK, kèm câu hỏi gợi mở và ôn tập.</p><p>{contentStats.verifiedOutlines??0} dàn ý bài đã đối chiếu SGK điện tử. Mở từng bài để xem nguồn và trạng thái nội dung.</p></div><Link to={`/on-tap?lop=${curriculum.grade}`} className="ge-button ge-button-primary">Ôn giữa kỳ / cuối kỳ<ArrowRight size={16} /></Link></div>
        {/* Curriculum Chapters and Lessons Section */}
        <div className="ge-grade-catalogue space-y-8">
          
          {/* Header & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--color-border)]">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="ge-chip-label">
                  Danh mục bài học
                </h2>
                <span className="px-2.5 py-0.5 rounded-[var(--ge-radius-control)] bg-[var(--color-primary)]/10 dark:bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs font-bold">
                  {curriculum.totalLessons} mục
                </span>
              </div>
              <p className="text-sm text-[var(--color-muted)] mt-1">
                Chọn bài để học theo từng mục, ghi nhớ và luyện tập.
              </p>
            </div>
            
            {/* Search Input */}
            <div className="w-full md:w-80 relative">
              <label htmlFor="grade-lesson-search" className="ge-grade-search-label">Tìm bài trong lớp {curriculum.grade}</label>
              <div className="relative">
                <Search size={16} aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
                <input
                  ref={searchInputRef}
                  id="grade-lesson-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm kiếm bài học..."
                  aria-describedby={searchQuery ? 'grade-search-result' : undefined}
                  className="w-full pl-10 pr-12 py-2.5 rounded-[var(--ge-radius-control)] bg-[var(--color-surface)] border border-[var(--color-border)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)]/60 dark:placeholder:text-[var(--color-muted)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="ge-grade-clear absolute right-0 top-1/2 -translate-y-1/2 text-[var(--color-muted)] hover:text-[var(--color-text)]"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Search Result Counter when searching */}
          {searchQuery && (
            <div id="grade-search-result" role="status" aria-live="polite" className="ge-content-switch ge-grade-search-summary">
              <div className="ge-grade-search-summary-copy">
                <Filter size={16} aria-hidden="true" />
                <span>
                  Tìm thấy <strong className="text-[var(--color-primary)]">{totalFilteredCount}</strong> kết quả cho từ khóa &ldquo;{searchQuery}&rdquo;
                </span>
              </div>
              <button
                type="button"
                onClick={clearSearch}
                className="ge-grade-search-reset"
              >
                Hiện tất cả bài học
              </button>
            </div>
          )}

          {/* No results empty state */}
          {filteredGroups.length === 0 && (
            <div className="p-10 rounded-[var(--ge-radius-control)] bg-[var(--color-surface)] border border-dashed border-[var(--color-border)] text-center space-y-3">
              <div className="w-12 h-12 rounded-[var(--ge-radius-control)] bg-[var(--color-primary-subtle)] dark:bg-[var(--color-bg)] mx-auto flex items-center justify-center text-[var(--color-muted)]">
                <Search size={22} />
              </div>
              <h3 className="text-base font-bold text-[var(--color-heading)]">
                Không tìm thấy bài học nào phù hợp
              </h3>
              <p className="ge-grade-empty-query text-sm text-[var(--color-muted)] max-w-md mx-auto">
                Không có bài học nào chứa từ khóa &ldquo;{searchQuery}&rdquo;. Hãy thử tìm với từ khóa khác hoặc xóa bộ lọc.
              </p>
              <button
                type="button"
                onClick={clearSearch}
                className="ge-grade-empty-reset inline-flex items-center gap-2 px-4 py-2 rounded-[var(--ge-radius-control)] bg-[var(--color-primary)] text-[var(--color-on-primary)] text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors"
              >
                Xóa tìm kiếm
              </button>
            </div>
          )}

          {/* List of Chapter Groups */}
          {filteredGroups.map((group, groupIndex) => {
            const path = getTextbookCurriculumPath(curriculum.grade, group.title, group.lessons[0]?.lessonNumber);
            const hasBookPart = curriculum.grade === 10 || curriculum.grade === 11;
            const partTitle = hasBookPart ? path[0] : undefined;
            const previousGroup = filteredGroups[groupIndex - 1];
            const previousPart = previousGroup && getTextbookCurriculumPath(curriculum.grade, previousGroup.title, previousGroup.lessons[0]?.lessonNumber)[0];
            const groupTitle = hasBookPart ? path[1] : path[0];
            const GroupHeading = hasBookPart ? 'h4' : 'h3';
            const LessonHeading = hasBookPart && groupTitle ? 'h5' : 'h4';
            return (
              <React.Fragment key={group.id}>
                {partTitle && partTitle !== previousPart && <h3 className="ge-grade-part-heading">{partTitle}</h3>}
              <div
                className="ge-grade-chapter"
              >
                {/* Group Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--color-border)]/70">
                  <div className="space-y-1">
                    {groupTitle && <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-[var(--ge-radius-control)] bg-[var(--color-primary)]" />
                      <GroupHeading className="ge-chip-label ge-chip-small">
                        {groupTitle}
                      </GroupHeading>
                    </div>}
                    {group.isNeutralGroup && (
                      <p className="text-xs text-[var(--color-muted)] italic pl-4">
                        * Tên chương SGK chưa được đối chiếu chính thức, hiển thị trung lập theo danh sách bài học
                      </p>
                    )}
                    {group.isGeneralTopic && (
                      <p className="text-xs text-[var(--color-muted)] italic pl-4">
                        * Chủ đề chung tích hợp liên môn Lịch sử và Địa lí cấp THCS
                      </p>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-[var(--color-muted)] self-start sm:self-auto pl-4 sm:pl-0">
                    {group.lessons.length} bài
                  </div>
                </div>

                {/* Lesson Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.lessons.map((lesson) => {
                    const badge = lesson.catalogRole === 'supplement'
                      ? { label: 'Bài bổ trợ', bg: 'ge-grade-badge' }
                      : getContentTypeBadge(lesson.contentType, lesson.lessonNumber, lesson.title);
                    const models = getLessonThreeDLinks(lesson.id);
                    const background = getLessonCardBackground(lesson.id);

                    return (
                      <div
                        key={lesson.id}
                        className="ge-grade-lesson-card group" data-has-model={models.length>0 || undefined}
                      >
                        {background && (
                          <div className="ge-grade-card-art" data-kind={background.kind} aria-hidden="true">
                            <img
                              src={background.src}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              draggable={false}
                              onError={(event) => { event.currentTarget.hidden = true; }}
                            />
                          </div>
                        )}
                        <div className="space-y-3">

                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className={`px-2.5 py-0.5 rounded-[var(--ge-radius-control)] text-xs font-bold ${badge.bg}`}>
                              {badge.label}
                            </span>
                            
                            {models.length>0 ? (
                              <span className="ge-grade-model-tags" role="group" aria-label="Mô hình 3D liên quan">
                                {models.map(model=><span key={model.id} className="ge-grade-model-tag inline-flex items-center gap-1 px-2.5 py-0.5 rounded-[var(--ge-radius-control)] text-xs font-bold bg-[var(--color-accent-lime)] text-[var(--color-on-accent)] shadow-xs">
                                  {model.id==='globe'?<Globe size={12} aria-hidden="true"/>:<Box size={12} aria-hidden="true"/>}
                                  {model.tagLabel}
                                </span>)}
                              </span>
                            ) : (
                              <span className="text-[11px] font-medium text-[var(--color-muted)]">
                                {lesson.catalogRole === 'supplement' ? 'Học liệu bổ trợ' : getLessonOutlineStatus(lesson.id)==='verified_outline' ? 'Đề mục đã đối chiếu SGK' : isLessonAuthored(lesson.id) ? 'Đề mục đang đối chiếu' : 'Đang biên soạn'}
                              </span>
                            )}
                          </div>

                          {/* Lesson Title */}
                          <LessonHeading className="text-base font-bold text-[var(--color-heading)] leading-snug group-hover:text-[var(--color-primary)] transition-colors">
                            {lesson.title}
                          </LessonHeading>

                          {/* Lesson Source Footnote */}
                          {hasVisualLesson(lesson.id)&&<span className="inline-flex rounded-[var(--ge-radius-control)] bg-[var(--color-mist)] px-2 py-1 text-[10px] font-semibold text-[var(--color-heading)] dark:bg-[var(--color-primary-subtle)] dark:text-[var(--color-heading)]">Minh họa tương tác</span>}
                          <div className="text-[11px] text-[var(--color-muted)]">
                            {lesson.sourceUrl ? 'Sách giáo khoa · Kết nối tri thức với cuộc sống' : 'Bài đọc GEOEASY · xem nguồn trong bài'}
                          </div>

                        </div>

                        {/* Bottom Actions */}
                        <div className="pt-4 mt-3 border-t border-[var(--color-border)]/60 flex flex-wrap items-center justify-between gap-3">
                          
                          <Link
                            to={`/lop/${curriculum.grade}/${lesson.id}`}
                            aria-label={`Xem bài: ${lesson.title}`}
                            className="ge-stretched-link inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-primary)] group-hover:underline"
                          >
                            <span>Xem chi tiết</span>
                            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                          </Link>

                          {models.length>0 && <div className="ge-grade-model-actions" role="group" aria-label={`Mở mô hình 3D của bài: ${lesson.title}`}>{models.map(model=>(
                            <Link
                              key={model.id}
                              to={model.href}
                              className="ge-grade-model-link relative z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-[var(--ge-radius-control)] text-xs font-bold bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-on-primary)] dark:bg-[var(--color-primary)] dark:hover:bg-[var(--color-primary-hover)] dark:text-[var(--color-on-primary)] transition-colors shadow-xs"
                              title={`Mở mô hình ${model.title}`}
                              aria-label={`Mở mô hình ${model.title} cho bài: ${lesson.title}`}
                            >
                              {model.id==='globe'?<Globe size={12} aria-hidden="true"/>:<Box size={12} aria-hidden="true"/>}
                              <span>{models.length===1?'Mở 3D':`Mở ${model.tagLabel}`}</span>
                            </Link>
                          ))}</div>}

                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
              </React.Fragment>
            );
          })}

        </div>

        <a className="ge-grade-art-credits text-xs text-[var(--color-muted)] underline underline-offset-4" href={LESSON_CARD_CREDITS_URL} target="_blank" rel="noopener noreferrer">
          Nguồn hình nền bài học
        </a>

        {/* Switch to sibling grades */}
        <div className="mt-14 pt-8 border-t border-[var(--color-border)]">
          <div className="text-sm font-bold text-[var(--color-heading)] mb-4">
            Các khối lớp khác trong {levelMeta.title}:
          </div>
          <div className="flex flex-wrap gap-3">
            {siblingGrades.map((g) => {
              const isCurrent = g === curriculum.grade;
              return (
                <Link
                  key={g}
                  to={`/lop/${g}`}
                  className={`px-4 py-2 rounded-[var(--ge-radius-control)] text-sm font-semibold transition-all min-h-[44px] flex items-center justify-center ${
                    isCurrent
                      ? 'bg-[var(--color-primary)] text-[var(--color-on-primary)] dark:bg-[var(--color-primary)] dark:text-[var(--color-on-primary)] shadow-sm pointer-events-none'
                      : 'bg-[var(--color-surface)] text-[var(--color-heading)] border border-[var(--color-border)] hover:border-[var(--color-primary)]'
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
