const ProjectCardSkeleton = () => {

  return (

    <div className="glass overflow-hidden rounded-xl border border-white/10">

      {/* IMAGE */}

      <div className="relative h-56 overflow-hidden rounded-xl">

        <div className="absolute inset-0 animate-pulse bg-white/5" />

        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/10 to-transparent" />

      </div>

      {/* CONTENT */}

      <div className="p-5">

        {/* CATEGORY */}

        <div className="mb-4 h-6 w-24 animate-pulse rounded-full bg-white/10" />

        {/* TITLE */}

        <div className="mb-3 h-7 w-2/3 animate-pulse rounded bg-white/10" />

        {/* BUTTONS */}

        <div className="mt-8 flex gap-3">

          <div className="h-11 flex-1 animate-pulse rounded-xl bg-white/10" />

          <div className="h-11 flex-1 animate-pulse rounded-xl bg-white/10" />

        </div>

      </div>

    </div>

  );

};

export default ProjectCardSkeleton;