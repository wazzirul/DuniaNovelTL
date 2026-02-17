export default function PublicHomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary">
          Indo Novel Translation
        </h1>
        <p className="text-muted-foreground">
          Platform novel terjemahan Indonesia terbaik
        </p>
        <div className="flex gap-2 justify-center">
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
          <div className="w-3 h-3 rounded-full bg-secondary animate-pulse delay-75" />
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse delay-150" />
        </div>
        <p className="text-sm text-muted-foreground mt-8">
          🚧 Under Development - Phase 1: Foundation Setup 🚧
        </p>
      </div>
    </main>
  );
}
