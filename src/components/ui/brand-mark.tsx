/** The logo tile. Tilts when its parent has `group/brand` and is hovered. */
export function BrandMark() {
  return (
    <span className="grid size-9 place-items-center overflow-hidden rounded-[11px] border border-line bg-panel transition-[rotate,scale,border-color] duration-500 ease-spring group-hover/brand:scale-106 group-hover/brand:-rotate-8 group-hover/brand:border-line-strong">
      <img src="/images/logo.png" alt="" width={26} height={26} className="size-[26px]" />
    </span>
  );
}
