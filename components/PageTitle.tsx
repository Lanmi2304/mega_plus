export default function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="mt-4 mb-6 text-9xl leading-tight font-medium tracking-wide lg:text-[186px]">
      {children}
    </h1>
  );
}
