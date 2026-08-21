import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { Mug } from "@/data/mugs";

export function AddToCart({ mug }: { mug: Mug }) {
  const add = useCart((s) => s.add);
  const items = useCart((s) => s.items);
  const inCart = items.some((i) => i.mugId === mug.id);
  const [justAdded, setJustAdded] = useState(false);

  const soldOut = mug.inStock < 1;

  function handleAdd() {
    if (soldOut) return;
    add(mug.id);
    setJustAdded(true);
    toast.success(`${mug.name} added to cart`);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <Button
      size="lg"
      className="w-full sm:w-auto sm:min-w-[12rem]"
      disabled={soldOut}
      onClick={handleAdd}
    >
      {soldOut ? (
        "Sold out"
      ) : justAdded || inCart ? (
        <>
          <Check className="h-4 w-4" />
          {justAdded ? "Added" : "In cart"}
        </>
      ) : (
        <>
          <ShoppingBag className="h-4 w-4" />
          Add to cart
        </>
      )}
    </Button>
  );
}
