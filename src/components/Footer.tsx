export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="container px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* 🏷 Brand */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-foreground">
              My Store
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium lifestyle essentials for the modern individual.
            </p>
          </div>

          {/* 🛍 Shop */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Shop
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Bestsellers</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Sale</a></li>
            </ul>
          </div>

          {/* 📦 Help */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Help
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* 📞 Contact (UPDATED) */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              
              <li>Himanshu Gendhar</li>

              <li>
                <a
                  href="mailto:gendharhimanshugurjar10@gmail.com"
                  className="hover:text-foreground transition-colors"
                >
                  gendharhimanshugurjar10@gmail.com
                </a>
              </li>

              <li>
                <a
                  href="tel:+917049493647"
                  className="hover:text-foreground transition-colors"
                >
                  +91 70494 93647
                </a>
              </li>

              <li>Indore, Madhya Pradesh</li>

              {/*  Scroll to contact section */}
              <li>
                <a
                  href="#contact"
                  className="hover:text-foreground transition-colors"
                >
                  Contact Us
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* 🔻 Bottom */}
        <div className="border-t border-border mt-10 pt-6 text-center text-xs text-muted-foreground">
          © 2026 My Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}