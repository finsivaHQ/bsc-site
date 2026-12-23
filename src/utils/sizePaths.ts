export interface CupSpec {
  name: string;
  diff: number;
  us: string;
  eu: string;
}

export interface SizeSibling {
  band: number;
  cup: CupSpec;
}

export interface SizePageProps {
  band: number;
  cup: CupSpec;
  sisterDown: SizeSibling | null;
  sisterUp: SizeSibling | null;
}

export const SIZE_BANDS = [28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48];

export const SIZE_CUPS: CupSpec[] = [
  { name: 'AA', diff: 0, us: 'AA', eu: 'AA' },
  { name: 'A', diff: 1, us: 'A', eu: 'A' },
  { name: 'B', diff: 2, us: 'B', eu: 'B' },
  { name: 'C', diff: 3, us: 'C', eu: 'C' },
  { name: 'D', diff: 4, us: 'D', eu: 'D' },
  { name: 'DD', diff: 5, us: 'DD/E', eu: 'E' },
  { name: 'E', diff: 6, us: 'DDD/F', eu: 'F' },
  { name: 'F', diff: 7, us: 'G', eu: 'G' },
  { name: 'FF', diff: 8, us: 'H', eu: 'H' },
  { name: 'G', diff: 9, us: 'I', eu: 'I' },
  { name: 'GG', diff: 10, us: 'J', eu: 'J' },
  { name: 'H', diff: 11, us: 'K', eu: 'K' },
  { name: 'HH', diff: 12, us: 'L', eu: 'L' },
  { name: 'J', diff: 13, us: 'M', eu: 'M' },
];

export function buildSizeEntries(): Array<{ size: string; props: SizePageProps }> {
  const entries: Array<{ size: string; props: SizePageProps }> = [];

  for (let i = 0; i < SIZE_BANDS.length; i++) {
    for (let j = 0; j < SIZE_CUPS.length; j++) {
      const band = SIZE_BANDS[i];
      const cup = SIZE_CUPS[j];
      const size = `${band}${cup.name.toLowerCase()}`;

      let sisterDown: SizeSibling | null = null;
      if (i > 0 && j < SIZE_CUPS.length - 1) {
        sisterDown = { band: SIZE_BANDS[i - 1], cup: SIZE_CUPS[j + 1] };
      }

      let sisterUp: SizeSibling | null = null;
      if (i < SIZE_BANDS.length - 1 && j > 0) {
        sisterUp = { band: SIZE_BANDS[i + 1], cup: SIZE_CUPS[j - 1] };
      }

      entries.push({
        size,
        props: { band, cup, sisterDown, sisterUp },
      });
    }
  }

  return entries;
}
