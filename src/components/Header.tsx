import logo from "@/assets/logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <img src={logo} alt="Muhire Safari" className="h-12 md:h-16" />
      </div>
    </header>
  );
};

export default Header;
