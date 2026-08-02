export type Stat = {
  value: string;
  numeric: number;
  prefix: string;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: "98%", numeric: 98, prefix: "", suffix: "%", label: "Clean Claim Rate" },
  { value: "30%", numeric: 30, prefix: "", suffix: "%", label: "Average Revenue Increase" },
  { value: "< 25 Days", numeric: 25, prefix: "< ", suffix: " Days", label: "Average AR Days" },
  { value: "24/7", numeric: 24, prefix: "", suffix: "/7", label: "Claim Tracking & Reporting" },
];
