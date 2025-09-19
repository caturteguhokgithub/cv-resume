import React, { useState, useEffect, useRef, useCallback } from "react";
import { NextPage } from "next";
import { dataEnId } from "@utils/dataEnglish";

const EnglishJeplakPage: NextPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [visibleItems, setVisibleItems] = useState(20); // Initial number of items to show
  const [isLoading, setIsLoading] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadingRef = useRef<HTMLDivElement | null>(null);

  function capitalizeFirstLetter(string: string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  // Filter out groups with empty sentences
  const validGroups = dataEnId.filter((group) => group.sentences.length > 0);

  // Get current group's sentences
  const currentGroupSentences = validGroups[activeTab]?.sentences || [];
  const displayedSentences = currentGroupSentences.slice(0, visibleItems);

  // Intersection Observer for lazy loading
  const lastItemRef = useCallback(
    (node: HTMLDivElement) => {
      if (isLoading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (
          entries[0].isIntersecting &&
          visibleItems < currentGroupSentences.length
        ) {
          setIsLoading(true);
          setTimeout(() => {
            setVisibleItems((prev) =>
              Math.min(prev + 20, currentGroupSentences.length)
            );
            setIsLoading(false);
          }, 300);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isLoading, visibleItems, currentGroupSentences.length]
  );

  // Reset visible items when tab changes
  useEffect(() => {
    setVisibleItems(20);
  }, [activeTab]);

  // Cleanup observer on unmount
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  return (
    <div className="mx-auto max-w-[1400px] text-stone-800 py-[40px]">
      <div>
        <h1 className="px-6 pb-10 text-6xl text-center">English Jeplak</h1>
      </div>

      {/* Tab Navigation */}
      <div className="mx-6 mb-8">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 max-[767.98px]:overflow-x-auto max-[767.98px]:flex-nowrap webkit-scrollbar-hidden">
          {validGroups.map((group, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-200 border-b-2 whitespace-nowrap ${
                activeTab === index
                  ? "text-blue-600 border-blue-600 bg-blue-50"
                  : "text-slate-600 border-transparent hover:text-slate-800 hover:border-slate-300"
              }`}
            >
              {capitalizeFirstLetter(group.group)} ({group.id})
              <span className="px-2 py-1 ml-2 text-xs rounded-full bg-slate-200 text-slate-600">
                {group.sentences.length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mx-6 font-['Poppins',_sans-serif]">
        <h2 className="text-xl text-slate-600 mb-5 capitalize max-[767.98px]:text-lg">
          {validGroups[activeTab]?.group} ({validGroups[activeTab]?.id})
        </h2>

        <div className="grid grid-cols-5 gap-6 max-h-[calc(100vh-352px)] overflow-y-auto max-[1199.98px]:grid-cols-4 max-[991.98px]:grid-cols-3 max-[767.98px]:grid-cols-2 max-[575.98px]:grid-cols-1 max-[575.98px]:gap-2 max-[767.98px]:max-h-[calc(100vh-368px)]">
          {displayedSentences.map((data, index) => (
            <div
              key={index}
              ref={index === displayedSentences.length - 1 ? lastItemRef : null}
              className="relative flex flex-col justify-center px-4 py-8 text-center transition-shadow duration-200 border border-solid rounded-lg border-slate-300 hover:shadow-md max-[575.98px]:p-4"
            >
              <span className="absolute text-xl text-slate-300 top-1 left-2">
                {index + 1}
              </span>
              <strong className="text-lg font-normal leading-[22px] max-[575.98px]:text-base">
                {capitalizeFirstLetter(data.en)}
              </strong>
              <span className="text-base text-slate-500 font-light leading-[18px] mt-1 max-[575.98px]:text-sm max-[575.98px]:mt-0">
                {capitalizeFirstLetter(data.id)}
              </span>
            </div>
          ))}
        </div>

        {/* Loading indicator */}
        {isLoading && (
          <div className="flex justify-center py-8">
            <div className="w-8 h-8 border-b-2 border-blue-600 rounded-full animate-spin"></div>
          </div>
        )}

        {/* End of content indicator */}
        {visibleItems >= currentGroupSentences.length &&
          currentGroupSentences.length > 0 && (
            <div className="mt-8 text-center text-slate-500">
              <p>All {currentGroupSentences.length} items loaded</p>
            </div>
          )}

        {/* Empty state */}
        {currentGroupSentences.length === 0 && (
          <div className="mt-12 text-center text-slate-500">
            <p>No sentences available for this group</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnglishJeplakPage;
