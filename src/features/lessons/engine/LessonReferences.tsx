import React from 'react';
import { BookOpen, ExternalLink, Bookmark } from 'lucide-react';
import { LessonReference } from '../../../types/lessonEngine';

interface LessonReferencesProps {
  references: LessonReference[];
  sources: string[];
}

export const LessonReferences: React.FC<LessonReferencesProps> = ({
  references,
  sources
}) => {
  return (
    <footer
      id="section-references"
      aria-labelledby="heading-references"
      className="p-6 sm:p-8 rounded-[24px] bg-[#F9FBFA] dark:bg-[#0C1F31] border border-[#DDE6EA] dark:border-[#315066] space-y-4"
    >
      <div className="flex items-center gap-2 pb-3 border-b border-[#DDE6EA]/70 dark:border-[#315066]/70">
        <div className="p-2 rounded-xl bg-[#367EC7]/10 dark:bg-[#79B9F2]/20 text-[#367EC7] dark:text-[#79B9F2]">
          <BookOpen size={16} />
        </div>
        <h3
          id="heading-references"
          className="text-base sm:text-lg font-bold text-[#3B5374] dark:text-[#E9F4FC]"
        >
          Tài liệu tham khảo & Căn cứ thẩm định
        </h3>
      </div>

      <div className="space-y-3">
        {references.map((ref, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-white dark:bg-[#152E45] border border-[#DDE6EA] dark:border-[#315066] flex items-start gap-3 text-xs"
          >
            <Bookmark size={15} className="text-[#367EC7] dark:text-[#79B9F2] shrink-0 mt-0.5" />
            <div className="space-y-0.5 flex-1">
              <div className="font-bold text-[#3B5374] dark:text-[#E9F4FC]">
                {ref.title}
              </div>
              <p className="text-[#607284] dark:text-[#B1C6D6]">
                {ref.authorOrPublisher} {ref.year ? `· ${ref.year}` : ''}
              </p>
              {ref.note && (
                <p className="text-[11px] text-[#2968aa] dark:text-[#99ccf6] italic">
                  Ghi chú: {ref.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {sources.length > 0 && (
        <div className="pt-2 text-[11px] text-[#607284] dark:text-[#B1C6D6] space-y-1">
          <div className="font-semibold uppercase tracking-wider text-[#3B5374] dark:text-[#E9F4FC]">
            Nguồn dữ liệu kế hoạch giảng dạy:
          </div>
          <ul className="list-disc list-inside space-y-0.5">
            {sources.map((src, i) => (
              <li key={i}>{src}</li>
            ))}
          </ul>
        </div>
      )}
    </footer>
  );
};
