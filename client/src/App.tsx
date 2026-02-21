import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/lib/theme-context";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { ToastProvider } from "@/lib/toast-context";
import { Navbar } from "@/components/navbar";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { WhatsAppFAB } from "@/components/whatsapp-fab";
import { Loader } from "@/components/loader";
import Home from "@/pages/home";
import Koleksi from "@/pages/koleksi";
import ProductDetail from "@/pages/product-detail";
import Tentang from "@/pages/tentang";
import Keranjang from "@/pages/keranjang";
import Kontak from "@/pages/kontak";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/koleksi" component={Koleksi} />
      <Route path="/produk/:slug" component={ProductDetail} />
      <Route path="/tentang" component={Tentang} />
      <Route path="/keranjang" component={Keranjang} />
      <Route path="/kontak" component={Kontak} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <CartProvider>
          <WishlistProvider>
            <ToastProvider>
              <Loader />
              <ScrollProgress />
              <Navbar />
              <Router />
              <MobileBottomNav />
              <WhatsAppFAB />
            </ToastProvider>
          </WishlistProvider>
        </CartProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
