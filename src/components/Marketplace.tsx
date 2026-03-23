import { useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { kits, products } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import KitCard from "./KitCard";
import ItemCard from "./ItemCard";
import { Package, Wrench, Trash2, CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "kits", label: "Kits Prontos", icon: Package },
  { id: "avulsos", label: "Monte seu Som", icon: Wrench },
] as const;

const Marketplace = () => {
  const [activeTab, setActiveTab] = useState<"kits" | "avulsos">("kits");
  const [rentalDate, setRentalDate] = useState<Date>();
  const { clearCart, itemCount } = useCart();

  return (
    <section id="marketplace" className="py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-black uppercase text-center mb-4">
          Nossos <span className="text-gradient">Equipamentos</span>
        </h2>
        <p className="font-body text-center text-muted-foreground max-w-2xl mx-auto mb-8">
          Escolha um kit pronto ou monte seu próprio som com itens avulsos.
        </p>

        {/* Date picker */}
        <div className="flex justify-center mb-8">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-[280px] justify-start text-left font-body",
                  !rentalDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {rentalDate ? format(rentalDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) : "Selecione a data da locação"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="center">
              <Calendar
                mode="single"
                selected={rentalDate}
                onSelect={setRentalDate}
                disabled={(date) => date < new Date()}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 font-heading font-bold text-sm uppercase tracking-wider px-6 py-3 rounded-lg transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground glow-orange"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "kits" ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kits.map((kit) => (
              <KitCard key={kit.id} kit={kit} rentalDate={rentalDate} />
            ))}
          </div>
        ) : (
          <>
            {itemCount > 0 && (
              <div className="flex justify-center mb-6">
                <button
                  onClick={clearCart}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive font-heading font-bold uppercase tracking-wider transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Limpar Carrinho
                </button>
              </div>
            )}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {products.map((product) => (
                <ItemCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Marketplace;
