import { useState } from "react";
import { Kit } from "@/data/products";
import { Check, FileText } from "lucide-react";
import CustomerQuoteModal from "@/components/CustomerQuoteModal";
import { downloadPdfBlob, generateQuotePdf } from "@/lib/quote-api";
import { useToast } from "@/components/ui/use-toast";

const WHATSAPP_NUMBER = "5512981516287";

const KitCard = ({ kit, rentalDate }: { kit: Kit; rentalDate?: Date }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const formatDateForApi = (date?: Date) => {
    if (!date) return undefined;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleGenerateKitPdf = async (client: { name: string; phone: string; email: string }) => {
    const result = await generateQuotePdf({
      client,
      items: [
        {
          id: kit.id,
          name: kit.name,
          quantity: 1,
          unit_price: kit.price,
        },
      ],
      rental_date: formatDateForApi(rentalDate),
      notes: `Itens do kit: ${kit.items.join("; ")}`,
    });

    const timestamp = new Date().toISOString().slice(0, 10);
    downloadPdfBlob(result.blob, `orcamento-${kit.id}-${timestamp}.pdf`);

    const rentalDateText = rentalDate
      ? ` para o dia ${String(rentalDate.getDate()).padStart(2, "0")}/${String(rentalDate.getMonth() + 1).padStart(2, "0")}/${rentalDate.getFullYear()}`
      : "";
    const whatsappMessage = encodeURIComponent(
      `Ola! Gostaria de contratar o ${kit.name} no valor de R$ ${kit.price.toFixed(2)}${rentalDateText}. Podemos fechar?`
    );
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

    toast({
      title: "Orcamento gerado",
      description: "Download da proposta realizado com sucesso.",
    });

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-300 group flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img
          src={kit.image}
          alt={kit.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-heading text-xl font-bold mb-3">{kit.name}</h3>
        <ul className="space-y-2 mb-6 flex-1">
          {kit.items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
              <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
        <div className="flex items-end justify-between mt-auto">
          <div>
            <span className="text-sm text-muted-foreground font-body">A partir de</span>
            <p className="font-heading text-3xl font-black text-primary">
              R$ {kit.price.toFixed(0)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-primary-foreground font-heading font-bold text-sm uppercase px-5 py-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            Alugar <FileText className="w-4 h-4" />
          </button>
        </div>
      </div>

      <CustomerQuoteModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="Dados para o Kit"
        description={`Preencha seus dados para gerar o orçamento em PDF do ${kit.name}.`}
        submitLabel="Gerar PDF do Kit"
        totalLabel="Valor do kit"
        totalValue={`R$ ${kit.price.toFixed(2)}`}
        onSubmit={handleGenerateKitPdf}
      />
    </div>
  );
};

export default KitCard;
