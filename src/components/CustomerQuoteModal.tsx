import { FormEvent, useState } from "react";
import { Loader2, UserRound } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface CustomerFormData {
  name: string;
  phone: string;
  email: string;
}

interface CustomerQuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  submitLabel: string;
  totalLabel?: string;
  totalValue?: string;
  onSubmit: (data: CustomerFormData) => Promise<void>;
}

const INITIAL_DATA: CustomerFormData = {
  name: "",
  phone: "",
  email: "",
};

const CustomerQuoteModal = ({
  open,
  onOpenChange,
  title,
  description,
  submitLabel,
  totalLabel,
  totalValue,
  onSubmit,
}: CustomerQuoteModalProps) => {
  const [formData, setFormData] = useState<CustomerFormData>(INITIAL_DATA);
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setError("");
      setFormData(INITIAL_DATA);
      setIsSubmitting(false);
    }
  };

  const validate = () => {
    const name = formData.name.trim();
    const phone = formData.phone.trim();
    const email = formData.email.trim();

    if (name.length < 2) {
      return "Informe um nome valido.";
    }

    if (phone.length < 8) {
      return "Informe um telefone valido.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Informe um email valido.";
    }

    return "";
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
      });
      handleClose(false);
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : "Erro ao gerar orcamento.";
      setError(message);
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="border-border bg-card text-card-foreground sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl font-black uppercase tracking-wide text-primary flex items-center gap-2">
            <UserRound className="w-5 h-5" />
            {title}
          </DialogTitle>
          <DialogDescription className="font-body text-muted-foreground">
            {description}
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="customer-name" className="font-heading uppercase tracking-wider text-xs">Nome</Label>
            <Input
              id="customer-name"
              value={formData.name}
              onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
              placeholder="Seu nome completo"
              className="font-body"
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="customer-phone" className="font-heading uppercase tracking-wider text-xs">Telefone</Label>
            <Input
              id="customer-phone"
              value={formData.phone}
              onChange={(event) => setFormData((prev) => ({ ...prev, phone: event.target.value }))}
              placeholder="(12) 99999-0000"
              className="font-body"
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="customer-email" className="font-heading uppercase tracking-wider text-xs">Email</Label>
            <Input
              id="customer-email"
              type="email"
              value={formData.email}
              onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
              placeholder="voce@email.com"
              className="font-body"
              disabled={isSubmitting}
              required
            />
          </div>

          {totalLabel && totalValue && (
            <div className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-3 flex items-center justify-between">
              <span className="font-body text-sm text-muted-foreground">{totalLabel}</span>
              <span className="font-heading text-lg font-black text-primary">{totalValue}</span>
            </div>
          )}

          {error && <p className="text-sm text-destructive font-body">{error}</p>}

          <DialogFooter>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-heading font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              {isSubmitting ? "Gerando..." : submitLabel}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CustomerQuoteModal;
