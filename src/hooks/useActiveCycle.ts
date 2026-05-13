import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type CycleStatus = "ACTIVE" | "LOCKED" | "LOADING";

interface ActiveCycle {
  status: CycleStatus;
  hours: number;
  minutes: number;
  seconds: number;
  cycleTitle?: string;
  endDate?: string;
}

const computeRemaining = (endIso: string) => {
  const end = new Date(endIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, end - now);
  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { hours, minutes, seconds, isOver: diff <= 0 };
};

export const useActiveCycle = (): ActiveCycle => {
  const [cycle, setCycle] = useState<ActiveCycle>({
    status: "LOADING",
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;

    const load = async () => {
      const { data, error } = await supabase
        .from("access_cycles")
        .select("title, start_date, end_date, is_active, current_phase")
        .eq("is_active", true)
        .order("end_date", { ascending: true })
        .limit(1)
        .maybeSingle();

      if (error || !data) {
        setCycle({ status: "LOCKED", hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const tick = () => {
        const { hours, minutes, seconds, isOver } = computeRemaining(data.end_date);
        setCycle({
          status: isOver ? "LOCKED" : "ACTIVE",
          hours,
          minutes,
          seconds,
          cycleTitle: data.title,
          endDate: data.end_date,
        });
      };

      tick();
      timer = setInterval(tick, 1000);
    };

    load();

    return () => {
      if (timer) clearInterval(timer);
    };
  }, []);

  return cycle;
};
