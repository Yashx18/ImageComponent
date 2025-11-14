const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(' ');
};

export const ImageComponent = () => {
  return (
    <div
      className={cn(
        'flex h-80 w-full items-center justify-center rounded-lg border border-neutral-300/40 bg-neutral-200/30 dark:border-neutral-800 dark:bg-[#101010]/60',
        // Gradients
        'bg-[repeating-radial-gradient(circle,rgba(0,0,0,0.2)_0px,rgba(0,0,0,0.2)_1px,transparent_1px,transparent_12px)] bg-[length:12px_12px] dark:bg-[repeating-radial-gradient(circle,rgba(255,255,255,0.2)_0px,rgba(255,255,255,0.2)_1px,transparent_1px,transparent_12px)]'
      )}
    >
      <div
        className={cn(
          'group relative h-50 w-50 transform rounded-md border border-neutral-600/6 bg-neutral-600/20 shadow-2xl perspective-distant'
        )}
      >
        <div className="cubic-bezier(.4, 0, .2, 1); absolute h-full w-full rotate-x-20 -rotate-y-10 rotate-z-20 overflow-hidden transition-transform duration-500 group-hover:rotate-x-0 group-hover:rotate-y-0 group-hover:rotate-z-0">
          <img
            src="/avatar.jpg"
            alt="avatar"
            className="h-full w-full rounded-md object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
};
