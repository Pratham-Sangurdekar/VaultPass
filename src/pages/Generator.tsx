import PasswordGenerator from "@/components/PasswordGenerator";

const Generator = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8">
        {/* Header */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                Password Generator
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Create strong, unique passwords with our advanced security generator
              </p>
            </div>
          </div>
        </section>

        {/* Generator Section */}
        <section className="pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <PasswordGenerator />
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-16 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-8 text-center">Password Security Tips</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 bg-card rounded-lg shadow-card">
                <h3 className="font-semibold mb-3">Use Unique Passwords</h3>
                <p className="text-sm text-muted-foreground">Never reuse passwords across different accounts. Each account should have its own unique password.</p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card">
                <h3 className="font-semibold mb-3">Enable 2FA</h3>
                <p className="text-sm text-muted-foreground">Add an extra layer of security with two-factor authentication wherever possible.</p>
              </div>
              <div className="p-6 bg-card rounded-lg shadow-card">
                <h3 className="font-semibold mb-3">Regular Updates</h3>
                <p className="text-sm text-muted-foreground">Update your passwords regularly, especially for important accounts like email and banking.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Generator;