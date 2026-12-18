import { ReactNode } from "react";
import SiteLink from "@/components/SiteLink";
import { FaArrowLeft } from "react-icons/fa";

interface Props {
  icon?: ReactNode;
  image?: ReactNode;
  title: string;
  subtitle: string;
  gradientFrom?: string;
  gradientTo?: string;
  backUrl?: string;
}

export default function PageHeader({
  icon,
  image,
  title,
  subtitle,
  gradientFrom,
  gradientTo,
  backUrl,
}: Props) {
  return (
    <>
      <div className="relative p-6 text-center border-b border-gray-300/30">
        {backUrl && (
          <SiteLink
            href={backUrl}
            aria-label="Back to home"
            className={`absolute left-2 sm:left-4 ${image ? "top-12" : "top-8"} p-3 hover:bg-white/30 rounded-lg transition-colors`}
          >
            <FaArrowLeft className="w-5 h-5 text-gray-600" />
          </SiteLink>
        )}
        {image ? (
          <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden shadow-lg">
            {image}
          </div>
        ) : (
          <div
            className={`w-16 h-16 bg-gradient-to-br ${gradientFrom} ${gradientTo} rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg`}
          >
            {icon}
          </div>
        )}
        <h1 className="text-black font-semibold text-xl mb-2">{title}</h1>
        <p className="text-gray-700 font-medium text-sm">{subtitle}</p>
      </div>
    </>
  );
}
