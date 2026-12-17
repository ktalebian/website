import Image from "next/image";
import { Dock, ProjectsWidget } from "@/components";

export default function Home() {
  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="relative z-10 flex-1 overflow-y-auto -mx-6 px-4 pt-4 sm:px-6 sm:pt-8">
        <div className="mb-4 sm:mb-8">
          <div className="bg-white/60 backdrop-blur-3xl rounded-2xl px-4 py-3 sm:p-6 border border-gray-300/50 shadow-lg cursor-pointer transform transition-all duration-200 hover:scale-[1.02] hover:shadow-xl">
            <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 sm:flex sm:items-start sm:gap-4">
              <div className="size-12 sm:size-20 rounded-full shadow-lg flex-shrink-0 overflow-hidden">
                <Image
                  src="/kousha.webp"
                  alt="Kousha Talebian"
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="contents sm:block flex-1 min-w-0">
                <h3 className="text-black font-semibold text-xl leading-tight">
                  About Me
                </h3>
                <p className="col-span-full text-gray-700 text-sm mt-2 sm:leading-relaxed">
                  Hey there! 👋 I&apos;m Kousha Talebian, an Iranian Canadian
                  with a Physics and Biomedical Engineering background.
                  I&apos;ve been coding for 15+ years and love building
                  solutions that work. I love to travel (35+ countries) and cook
                  in the kitchen. Excited to share projects I&apos;ve been
                  working on, and to connect with other tinkerers.
                </p>
                <div className="col-span-full flex flex-col gap-2 mt-3 sm:gap-3 sm:mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600 text-xs">
                      Full-stack Developer
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-600 text-xs">
                      Based in Vancouver, BC
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600 text-xs">
                      Principal Engineer at Twilio, Inc
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ProjectsWidget />
      </div>

      <Dock />
    </div>
  );
}
