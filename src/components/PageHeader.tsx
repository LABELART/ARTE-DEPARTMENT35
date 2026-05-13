import background3 from "@/assets/background_3.png";
interface PageHeaderProps {
  label?: string;
  title: string;
  className?: string;
}
const PageHeader = ({
  label,
  title,
  className
}: PageHeaderProps) => {
  return <section className={`relative pt-32 pb-16 px-6 lg:px-12 overflow-hidden ${className || ''}`}>
      {/* Background removed */}
      
      {/* Content */}
      <div className="container mx-auto relative z-10 pb-0 mb-0 ml-0 mt-0 pt-0 py-[13px]">
        {label && <p className="text-label mb-6 reveal py-[10px] mx-0 font-light whitespace-pre-line text-xl font-mono text-[#3ed83b]">{label}</p>}
        <h1 className="text-display max-w-4xl reveal-delayed text-justify px-0 mx-0 mr-0 pr-0 pl-0 ml-0 font-sans text-lg bg-[#41d841] text-primary-foreground font-normal">
          {title}
        </h1>
      </div>
    </section>;
};
export default PageHeader;