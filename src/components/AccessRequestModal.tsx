import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface AccessRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  cardTitle: string;
  isSubmissionOpen: boolean;
}

const AccessRequestModal = ({
  isOpen,
  onClose,
  cardTitle,
  isSubmissionOpen,
}: AccessRequestModalProps) => {
  const [email, setEmail] = useState("");
  const [instagram, setInstagram] = useState("");
  const [soundcloud, setSoundcloud] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Future: integrate with backend
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setEmail("");
    setInstagram("");
    setSoundcloud("");
    setIsSubmitted(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-background border-border max-w-md p-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <p className="text-[10px] tracking-[0.3em] text-muted-foreground/60 uppercase">
              {cardTitle}
            </p>
            <h2 className="text-xl tracking-wide">Access Request</h2>
          </div>

          {!isSubmissionOpen ? (
            // Closed State
            <div className="space-y-4 py-8">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Submissions currently closed.
              </p>
              <p className="text-sm text-muted-foreground/70">
                Next access cycle will be announced.
              </p>
            </div>
          ) : isSubmitted ? (
            // Success State
            <div className="space-y-4 py-8">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Access request received.
              </p>
              <p className="text-sm text-muted-foreground/70">
                If approved, instructions will be sent during the active window.
              </p>
            </div>
          ) : (
            // Form
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-3">
                <Input
                  type="email"
                  placeholder="Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-card border-border/50 h-11 text-sm placeholder:text-muted-foreground/40"
                />
                <Input
                  type="text"
                  placeholder="Instagram handle"
                  value={instagram}
                  onChange={(e) => setInstagram(e.target.value)}
                  className="bg-card border-border/50 h-11 text-sm placeholder:text-muted-foreground/40"
                />
                <Input
                  type="text"
                  placeholder="SoundCloud profile"
                  value={soundcloud}
                  onChange={(e) => setSoundcloud(e.target.value)}
                  className="bg-card border-border/50 h-11 text-sm placeholder:text-muted-foreground/40"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-foreground text-background hover:bg-foreground/90 text-xs tracking-[0.2em] uppercase"
              >
                Request Access
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AccessRequestModal;
