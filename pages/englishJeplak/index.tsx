import React from "react";
import { NextPage } from "next";
import { dataEnId } from "@utils/dataEnglish";

const EnglishJeplakPage: NextPage = () => {
 function capitalizeFirstLetter(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
 }

 // GROUP DATA LIST ARRAY react.dev/learn/rendering-lists || Try out some challenges || 3. Extracting a list item component

 return (
  <div className="mx-auto max-w-[1400px] text-stone-800 py-[60px]">
   <div>
    <h1 className="p-6 text-center text-6xl">English Jeplak</h1>
   </div>
   {dataEnId?.map((groupSentence, index) => (
    <div className="mt-12 mx-6 font-['Poppins',_sans-serif]" key={index}>
     <h2 className="text-xl text-slate-600 mb-5 capitalize max-[767.98px]:text-lg">
      {groupSentence.group} ({groupSentence.id})
     </h2>
     <div className="grid grid-cols-5 gap-6 max-[1199.98px]:grid-cols-4 max-[991.98px]:grid-cols-3 max-[767.98px]:grid-cols-2  max-[575.98px]:grid-cols-1">
      {groupSentence?.sentences.map((data, index) => (
       <div
        key={index}
        className="flex flex-col border border-solid border-slate-300 rounded-lg py-8 px-4 text-center relative justify-center"
       >
        <span className="text-slate-300 absolute top-1 left-2 text-xl">
         {index + 1}
        </span>
        <strong className="text-lg font-normal leading-[22px]">
         {capitalizeFirstLetter(data.en)}
        </strong>
        <span className="text-base text-slate-500 font-light leading-[18px] mt-1">
         {capitalizeFirstLetter(data.id)}
        </span>
       </div>
      ))}
     </div>
    </div>
   ))}
  </div>
 );
};

export default EnglishJeplakPage;
