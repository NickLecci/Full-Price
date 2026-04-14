"use client";

interface AnimatedTextProps {
  text: string;
  mode?: "words" | "chars";
  className?: string;
  staggerDelay?: number;
  containerDelay?: number;
}

export default function AnimatedText({
  text,
  className = "",
}: AnimatedTextProps) {
  return <span className={className}>{text}</span>;
}
