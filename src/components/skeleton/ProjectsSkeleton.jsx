import ProjectCardSkeleton from "./ProjectCardSkeleton";

const ProjectsSkeleton = () => {

  return (

    <section className="section-padding relative overflow-hidden">

      {/* BLUR */}

      <div className="blur-circle w-72 h-72 bg-blue-500/10 top-0 left-0" />

      {/* HEADER */}

      <div className="mb-20 max-w-3xl">

        <div className="mb-4 h-4 w-28 animate-pulse rounded-full bg-white/10" />

        <div className="h-12 w-72 animate-pulse rounded-xl bg-white/10" />

      </div>

      {/* GRID */}

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {

          Array.from({ length: 6 }).map((_, index) => (

            <ProjectCardSkeleton

              key={index}

            />

          ))

        }

      </div>

    </section>

  );

};

export default ProjectsSkeleton;