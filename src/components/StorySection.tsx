export const StorySection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-display">
            From Vision to <span className="gold-gradient">#1</span>
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              When an unknown artist walked into our studio with nothing but a dream and a melody, 
              we knew we were about to create something special. Three months later, that track 
              topped every chart in Kenya.
            </p>
            
            <p>
              That's the power of world-class production meeting raw talent. Every element meticulously 
              crafted, every frequency precisely tuned, every moment designed to connect with millions of hearts.
            </p>
            
            <p className="text-xl font-semibold text-foreground">
              Your sound deserves this level of excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-full animate-pulse-gold" />
              </div>
              <h3 className="text-xl font-semibold">Vision</h3>
              <p className="text-muted-foreground">Every hit starts with a clear artistic vision</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-full animate-pulse-gold" style={{ animationDelay: '0.5s' }} />
              </div>
              <h3 className="text-xl font-semibold">Precision</h3>
              <p className="text-muted-foreground">Meticulous attention to every sonic detail</p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-full animate-pulse-gold" style={{ animationDelay: '1s' }} />
              </div>
              <h3 className="text-xl font-semibold">Impact</h3>
              <p className="text-muted-foreground">Creating sounds that resonate globally</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};