const ProjectDetailsSkeleton = () => {

  return (

    <section className="section-padding pt-36 relative overflow-hidden">

      <div className="blur-circle w-80 h-80 bg-blue-500/10 top-0 left-0" />

      <div className="blur-circle w-80 h-80 bg-purple-500/10 bottom-0 right-0" />

      <div className="container mx-auto">

        <div className="glass rounded-3xl border border-white/10 p-6 md:p-10">

          {/* MAIN IMAGE */}

          <div className="relative h-60 md:h-130 overflow-hidden rounded-2xl bg-white/5">

            <div className="absolute inset-0 animate-pulse bg-white/5" />

            <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/10 to-transparent" />

          </div>

          {/* THUMBNAILS */}

          <div className="mt-5 flex gap-4 overflow-hidden">

            {

              Array.from({ length: 4 }).map((_, index) => (

                <div

                  key={index}

                  className="relative h-24 w-36 overflow-hidden rounded-xl bg-white/5"

                >

                  <div className="absolute inset-0 animate-pulse bg-white/5" />

                  <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/10 to-transparent" />

                </div>

              ))

            }

          </div>

          {/* TITLE */}

          <div className="mt-10 h-6 w-28 animate-pulse rounded-full bg-white/10" />

          <div className="mt-5 h-12 w-80 animate-pulse rounded-xl bg-white/10" />

          <div className="mt-4 h-5 w-full animate-pulse rounded bg-white/10" />

          <div className="mt-3 h-5 w-3/4 animate-pulse rounded bg-white/10" />

          {/* BUTTONS */}

          <div className="mt-8 flex flex-wrap gap-4">

            <div className="h-12 w-40 animate-pulse rounded-xl bg-white/10" />

            <div className="h-12 w-40 animate-pulse rounded-xl bg-white/10" />

          </div>

          {/* TECH STACK */}

          <div className="mt-14">

            <div className="mb-6 h-8 w-44 animate-pulse rounded bg-white/10" />

            <div className="flex flex-wrap gap-3">

              {

                Array.from({ length: 8 }).map((_, index) => (

                  <div

                    key={index}

                    className="h-11 w-32 animate-pulse rounded-xl bg-white/10"

                  />

                ))

              }

            </div>

          </div>

          {/* OVERVIEW */}

          <div className="mt-14">

            <div className="mb-6 h-8 w-52 animate-pulse rounded bg-white/10" />

            {

              Array.from({ length: 5 }).map((_, index) => (

                <div

                  key={index}

                  className="mb-3 h-5 w-full animate-pulse rounded bg-white/10"

                />

              ))

            }

          </div>

          {/* CHALLENGES + FUTURE */}

          <div className="mt-14 grid gap-10 lg:grid-cols-2">

            {

              Array.from({ length: 2 }).map((_, column) => (

                <div key={column}>

                  <div className="mb-6 h-8 w-44 animate-pulse rounded bg-white/10" />

                  <div className="space-y-4">

                    {

                      Array.from({ length: 4 }).map((_, index) => (

                        <div

                          key={index}

                          className="h-20 animate-pulse rounded-2xl bg-white/10"

                        />

                      ))

                    }

                  </div>

                </div>

              ))

            }

          </div>

        </div>

      </div>

    </section>

  );

};

export default ProjectDetailsSkeleton;