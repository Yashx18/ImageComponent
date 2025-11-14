import { ImageComponent } from '@/components/ImageComponent';

export default function Home() {
  return (
    <div className="font-inter bg-foreground dark:bg-background min-h-screen text-neutral-950">
      <main className="mx-auto flex h-screen w-full max-w-2xl items-center">
        <ImageComponent />
      </main>
    </div>
  );
}
