export declare const LOGO: {
  viewBox: string;
  bubble: string;
  dotsX: number[];
  dotY: number;
  dotR: number;
  smallDotsX: number[];
  smallDotR: number;
  underline: string;
  underlineViewBox: string;
  underlineWidth: number;
  green: string;
};
export declare function logoMarkup(o: { bubble: string; dots: string; small?: boolean }): string;
export declare function underlineSvg(o: { color: string; width: number; height: number }): string;
export declare function iconSvg(pageColor: string): string;
