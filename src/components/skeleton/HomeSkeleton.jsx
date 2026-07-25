import ProjectCardSkeleton from "./ProjectCardSkeleton";

const HomeSkeleton = () => {

  return (

    <div className="section-padding space-y-32">

      {/* HERO */}

      <section className="grid items-center gap-16 lg:grid-cols-2">

        <div>

          <div className="mb-5 h-4 w-32 animate-pulse rounded-full bg-white/10" />

          <div className="mb-4 h-14 w-3/4 animate-pulse rounded-xl bg-white/10" />

          <div className="mb-3 h-6 w-full animate-pulse rounded bg-white/10" />

          <div className="mb-3 h-6 w-5/6 animate-pulse rounded bg-white/10" />

          <div className="mt-10 flex gap-4">

            <div className="h-12 w-40 animate-pulse rounded-xl bg-white/10" />

            <div className="h-12 w-40 animate-pulse rounded-xl bg-white/10" />

          </div>

        </div>

        <div className="mx-auto h-105 w-105 animate-pulse rounded-2xl bg-white/10" />

      </section>

      {/* ABOUT */}

      <section className="grid gap-12 lg:grid-cols-2">

        <div className="h-95 animate-pulse rounded-3xl bg-white/10" />

        <div>

          <div className="mb-5 h-4 w-28 animate-pulse rounded-full bg-white/10" />

          <div className="mb-5 h-10 w-72 animate-pulse rounded-xl bg-white/10" />

          {

            Array.from({ length: 5 }).map((_, index) => (

              <div
                key={index}
                className="mb-3 h-5 w-full animate-pulse rounded bg-white/10"
              />

            ))

          }

        </div>

      </section>

      {/* SKILLS */}

      <section>

        <div className="mb-12 h-12 w-72 animate-pulse rounded-xl bg-white/10" />

        <div className="grid gap-8 lg:grid-cols-3">

          {

            Array.from({ length: 3 }).map((_, index) => (

              <div
                key={index}
                className="rounded-3xl border border-white/10 p-8"
              >

                <div className="mb-8 h-8 w-32 animate-pulse rounded bg-white/10" />

                <div className="space-y-6">

                  {

                    Array.from({ length: 5 }).map((_, i) => (

                      <div key={i}>

                        <div className="mb-3 h-5 w-40 animate-pulse rounded bg-white/10" />

                        <div className="h-2 animate-pulse rounded-full bg-white/10" />

                      </div>

                    ))

                  }

                </div>

              </div>

            ))

          }

        </div>

      </section>      {/* EDUCATION */}

      <section>

        <div className="mb-12 h-12 w-80 animate-pulse rounded-xl bg-white/10" />

        <div className="space-y-6">

          {

            Array.from({ length: 3 }).map((_, index) => (

              <div
                key={index}
                className="rounded-3xl border border-white/10 p-8"
              >

                <div className="mb-4 h-7 w-64 animate-pulse rounded bg-white/10" />

                <div className="mb-3 h-5 w-40 animate-pulse rounded bg-white/10" />

                <div className="h-5 w-full animate-pulse rounded bg-white/10" />

              </div>

            ))

          }

        </div>

      </section>

      {/* PROJECTS */}

      <section>

        <div className="mb-12 h-12 w-72 animate-pulse rounded-xl bg-white/10" />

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

      {/* CONTACT */}

      <section className="grid gap-12 lg:grid-cols-2">

        <div>

          <div className="mb-5 h-10 w-64 animate-pulse rounded-xl bg-white/10" />

          {

            Array.from({ length: 4 }).map((_, index) => (

              <div
                key={index}
                className="mb-4 h-12 animate-pulse rounded-xl bg-white/10"
              />

            ))

          }

        </div>

        <div className="rounded-3xl border border-white/10 p-8">

          <div className="mb-5 h-12 animate-pulse rounded-xl bg-white/10" />

          <div className="mb-5 h-12 animate-pulse rounded-xl bg-white/10" />

          <div className="mb-5 h-40 animate-pulse rounded-xl bg-white/10" />

          <div className="h-12 w-40 animate-pulse rounded-xl bg-white/10" />

        </div>

      </section>

    </div>

  );

};

export default HomeSkeleton;