"use client";

import { Loader2Icon } from "lucide-react";
import { useEffect, useState } from "react";
import CountUp from "react-countup";

const ReactCountUpWrapper = ({ value }: { value: number }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Loader2Icon className="animate-spin" size={10} />;
  }

  return <CountUp duration={0.5} preserveValue end={value} decimals={0} />;
};

export default ReactCountUpWrapper;
