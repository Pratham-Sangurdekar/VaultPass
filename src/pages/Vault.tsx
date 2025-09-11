import PasswordVault from "@/components/PasswordVault";

const Vault = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-8">
        {/* Header */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">
                Password Vault
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Securely store and manage all your passwords in one place
              </p>
            </div>
          </div>
        </section>

        {/* Vault Section */}
        <PasswordVault />
      </main>
    </div>
  );
};

export default Vault;