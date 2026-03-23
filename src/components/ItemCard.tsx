import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { Plus } from "lucide-react";

const ItemCard = ({ product }: { product: Product }) => {
  const { addItem, items } = useCart();
  const cartItem = items.find((i) => i.product.id === product.id);
  const qty = cartItem?.quantity || 0;

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-300 group">
      <div className="relative h-40 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 bg-secondary text-secondary-foreground text-xs font-heading font-bold uppercase px-3 py-1 rounded-full">
          {product.category}
        </span>
      </div>
      <div className="p-4">
        <h4 className="font-heading font-bold text-sm mb-2">{product.name}</h4>
        <div className="flex items-center justify-between">
          <p className="font-heading text-xl font-black text-primary">
            R$ {product.price.toFixed(0)}
            <span className="text-xs text-muted-foreground font-body font-normal"> /dia</span>
          </p>
          <div className="flex items-center gap-2">
            {qty > 0 && (
              <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-heading font-bold flex items-center justify-center">
                {qty}
              </span>
            )}
            <button
              onClick={() => addItem(product)}
              className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label={`Adicionar ${product.name}`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
