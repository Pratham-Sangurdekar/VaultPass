import HeroSection from "@/components/HeroSection";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        
        {/* Quick Stats Section */}
        <section className="py-12 bg-accent/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-card rounded-lg shadow-card">
                <h3 className="text-2xl font-bold text-primary mb-2">24</h3>
                <p className="text-muted-foreground">Stored Passwords</p>
              </div>
              <div className="text-center p-6 bg-card rounded-lg shadow-card">
                <h3 className="text-2xl font-bold text-success mb-2">85%</h3>
                <p className="text-muted-foreground">Security Score</p>
              </div>
              <div className="text-center p-6 bg-card rounded-lg shadow-card">
                <h3 className="text-2xl font-bold text-warning mb-2">3</h3>
                <p className="text-muted-foreground">Weak Passwords</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;