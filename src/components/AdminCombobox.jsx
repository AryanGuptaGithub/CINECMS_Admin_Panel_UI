import { useMemo, useState } from "react";
import { ChevronsUpDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import initials from "../utils/initials";

export default function AdminCombobox({ admins = [], value, onChange, placeholder = "Select" }) {
  const [open, setOpen] = useState(false);
  const selected = admins.find((a) => a.id === value) || null;

  const items = useMemo(
    () => admins.map((a) => ({ value: String(a.id), label: a.name })),
    [admins]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full sm:w-80 justify-between rounded-xl border border-[#404a63] bg-[#1a2236] text-white/90 hover:border-yellow-400"
        >
          {selected ? selected.name : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0 bg-[#0f1626] border-[#3b4663]">
        <Command className="bg-transparent text-white">
          <CommandInput placeholder="Search admin…" className="placeholder:text-white/50" />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  key={item.value}
                  value={item.label}
                  className="text-white/90 data-[selected=true]:bg-yellow-500/10"
                  onSelect={() => {
                    onChange?.(admins.find((a) => String(a.id) === item.value)?.id);
                    setOpen(false);
                  }}
                >
                  <div className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-yellow-600/40 text-[10px]">
                    {initials(item.label)}
                  </div>
                  <span className="flex-1">{item.label}</span>
                  <Check className={`h-4 w-4 ${selected?.name === item.label ? "opacity-100" : "opacity-0"}`} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
