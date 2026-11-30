export interface TopSizeRow {
  size: string;
  chest: string;
  waist: string;
  length: string;
}

export interface BottomSizeRow {
  size: string;
  waist: string;
  hip: string;
  inseam: string;
}

/** Ukuran dalam sentimeter, diukur datar di atas meja. */
export const topSizes: TopSizeRow[] = [
  { size: "XS", chest: "86–90", waist: "70–74", length: "66" },
  { size: "S", chest: "90–96", waist: "74–80", length: "68" },
  { size: "M", chest: "96–102", waist: "80–86", length: "70" },
  { size: "L", chest: "102–108", waist: "86–92", length: "72" },
  { size: "XL", chest: "108–114", waist: "92–98", length: "74" },
];

export const bottomSizes: BottomSizeRow[] = [
  { size: "28", waist: "71–73", hip: "93–95", inseam: "76" },
  { size: "30", waist: "76–78", hip: "98–100", inseam: "77" },
  { size: "32", waist: "81–83", hip: "102–104", inseam: "78" },
  { size: "34", waist: "86–88", hip: "107–109", inseam: "79" },
  { size: "36", waist: "91–93", hip: "111–113", inseam: "80" },
];

export const measuringNotes = [
  "Dada — ukur melingkar bagian terlebar dada, jaga pita sejajar di bawah lengan.",
  "Pinggang — ukur melingkar bagian tersempit pinggang, tanpa menarik pita.",
  "Pinggul — ukur melingkar bagian terlebar pinggul, kaki rapat.",
  "Panjang — diukur dari titik tertinggi bahu ke ujung bawah, pakaian dalam posisi datar.",
  "Panjang kaki — diukur sepanjang sisi dalam kaki, dari jahitan pesak ke ujung bawah.",
];
