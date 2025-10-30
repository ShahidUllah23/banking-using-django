"use client";

import React from "react";
import CountUp from "react-countup";

type AnimatedCounterProps = {
  value: number;
  prefix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
};

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  prefix = "₨",
  decimals = 2,
  duration = 2.5,
  className = "",
}) => {
  return (
    <CountUp
      start={0}
      end={value || 0}
      duration={duration}
      prefix={prefix}
      decimals={decimals}
      separator=","
      className={className}
    />
  );
};

export default AnimatedCounter;
