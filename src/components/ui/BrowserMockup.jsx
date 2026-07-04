function BrowserMockup({ image, title }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d18] shadow-2xl">

      {/* Browser Header */}

      <div className="h-10 px-4 flex items-center justify-between border-b border-white/10 bg-[#151522]">

        <div className="flex gap-2">

          <span className="w-3 h-3 rounded-full bg-red-500"></span>

          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>

          <span className="w-3 h-3 rounded-full bg-green-500"></span>

        </div>

        <div className="text-xs text-gray-400 truncate">
          {title}
        </div>

        <div className="w-10" />

      </div>

      {/* Screenshot */}

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />
      </div>

    </div>
  );
}

export default BrowserMockup;