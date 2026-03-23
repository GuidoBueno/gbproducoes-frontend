import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart, X, Plus, Minus, Trash2, MessageCircle, FileText, CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import CustomerQuoteModal from "@/components/CustomerQuoteModal";
import { downloadPdfBlob, generateQuotePdf } from "@/lib/quote-api";
import { useToast } from "@/components/ui/use-toast";

const WHATSAPP_NUMBER = "5512981516287";

const Cart = () => {
  const { items, total, itemCount, isOpen, setIsOpen, updateQuantity, removeItem, clearCart } = useCart();
  const [rentalDate, setRentalDate] = useState<Date>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const dateText = rentalDate
    ? format(rentalDate, "dd/MM/yyyy", { locale: ptBR })
    : "";

  const sendWhatsApp = () => {
    const itemLines = items
      .map((i) => `${i.quantity}x ${i.product.name} - R$ ${(i.product.price * i.quantity).toFixed(2)}`)
      .join("\n");
    const dateLine = dateText ? `\nData da locação: ${dateText}` : "";
    const message = encodeURIComponent(
      `Olá! Fiz um orçamento no site e gostaria de alugar os seguintes itens:\n\n${itemLines}\n\nValor Total Estimado: R$ ${total.toFixed(2)}${dateLine}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const formatDateForApi = (date?: Date) => {
    if (!date) return undefined;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleGeneratePdf = async (client: { name: string; phone: string; email: string }) => {
    const result = await generateQuotePdf({
      client,
      items: items.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        quantity: item.quantity,
        unit_price: item.product.price,
      })),
      rental_date: formatDateForApi(rentalDate),
      notes: "Orcamento solicitado pelo carrinho do site.",
    });

    const timestamp = new Date().toISOString().slice(0, 10);
    downloadPdfBlob(result.blob, `orcamento-carrinho-${timestamp}.pdf`);

    toast({
      title: "Orcamento gerado",
      description: "Download da proposta realizado com sucesso.",
    });

    sendWhatsApp();
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-2xl glow-orange hover:scale-110 transition-transform"
        aria-label="Abrir carrinho"
      >
        <ShoppingCart className="w-6 h-6" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-heading font-bold flex items-center justify-center">
            {itemCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="relative w-full max-w-md bg-card border-l border-border h-full overflow-y-auto flex flex-col animate-fade-in-up" style={{ animationDuration: "0.3s" }}>
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="font-heading text-xl font-bold flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
                Carrinho de Orçamento
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Date picker inside cart */}
            <div className="px-6 pt-4">
              <label className="font-heading text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2 block">
                Data da Locação
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-body",
                      !rentalDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {rentalDate ? format(rentalDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) : "Selecione a data"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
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

            {items.length === 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-muted-foreground font-body">Seu carrinho está vazio.</p>
              </div>
            ) : (
              <>
                <div className="flex-1 p-6 space-y-4">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4 bg-secondary/50 rounded-lg p-3">
                      <img src={item.product.image} alt={item.product.name} className="w-14 h-14 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="font-heading text-sm font-bold truncate">{item.product.name}</p>
                        <p className="text-primary font-heading font-bold text-sm">
                          R$ {(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 rounded bg-muted flex items-center justify-center hover:bg-border transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-heading font-bold text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 rounded bg-muted flex items-center justify-center hover:bg-border transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="w-8 h-8 rounded bg-destructive/20 flex items-center justify-center hover:bg-destructive/30 transition-colors ml-1"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 border-t border-border space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-body text-muted-foreground">Total Estimado</span>
                    <span className="font-heading text-2xl font-black text-primary">R$ {total.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={sendWhatsApp}
                    className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Enviar Orçamento por WhatsApp
                  </button>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-heading font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-muted transition-colors"
                  >
                    <FileText className="w-5 h-5" />
                    Gerar Orçamento em PDF
                  </button>
                  <button
                    onClick={clearCart}
                    className="w-full text-sm text-muted-foreground hover:text-destructive font-body transition-colors"
                  >
                    Limpar carrinho
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <CustomerQuoteModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="Dados para o Orçamento"
        description="Preencha seus dados para gerar um PDF profissional com os itens do carrinho."
        submitLabel="Gerar PDF Profissional"
        totalLabel="Total estimado"
        totalValue={`R$ ${total.toFixed(2)}`}
        onSubmit={handleGeneratePdf}
      />
    </>
  );
};

export default Cart;
