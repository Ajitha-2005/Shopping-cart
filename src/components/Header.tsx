import { ShoppingCart, Store } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  cartItemsCount: number;
}

const Header = ({ cartItemsCount }: HeaderProps) => {
  const location = useLocation();
  const isCartPage = location.pathname === "/cart";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Store className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            ShopHub
          </h1>
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/">
            <Button 
              variant={isCartPage ? "ghost" : "default"} 
              size="sm"
            >
              Products
            </Button>
          </Link>
          
          <Link to="/cart" className="relative">
            <Button 
              variant={isCartPage ? "default" : "ghost"} 
              size="sm"
              className="gap-2"
            >
              <ShoppingCart className="h-4 w-4" />
              Cart
              {cartItemsCount > 0 && (
                <Badge 
                  variant="secondary" 
                  className="ml-1 h-5 min-w-5 rounded-full px-1.5 py-0 text-xs font-bold"
                >
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
