export default function IncludedBanner() {
  return (
    <div className="border-y border-[#A8884A]/15 bg-[#F9F7F4] py-4 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-10">
        <p className="text-[9px] uppercase tracking-[0.3em] text-[#A8884A]">
          Included with Every Entrée
        </p>
        <div className="hidden sm:block w-px h-3 bg-[#A8884A]/20" />
        <div className="flex flex-wrap justify-center gap-6 text-[9px] uppercase tracking-[0.2em] text-[#1A1A1A]/40">
          <span>Endless Homemade Focaccia</span>
          <span className="text-[#A8884A]/20">&middot;</span>
          <span>Dipping Oil</span>
          <span className="text-[#A8884A]/20">&middot;</span>
          <span>House Salad</span>
        </div>
      </div>
    </div>
  );
}
