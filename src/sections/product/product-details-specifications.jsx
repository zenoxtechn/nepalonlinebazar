// ----------------------------------------------------------------------

/** Groups from `product-details/{slug}` that have at least one row to show. */
export function getSpecificationGroups(specifications) {
  return (Array.isArray(specifications) ? specifications : [])
    .map((group) => ({
      title: group?.title,
      items: (group?.items || []).filter((item) => item?.label && item?.value),
    }))
    .filter((group) => group.items.length > 0);
}

/**
 * One table card per group. Layout follows the width of the container, not the
 * screen, so it also fits inside narrower pages such as quick order.
 */
export function ProductDetailsSpecifications({ groups, className = "" }) {
  const paired = groups.length > 1;

  return (
    <div className={`@container ${className}`}>
      <div
        className={`grid grid-cols-1 items-start gap-4 md:gap-5 ${
          paired ? "@4xl:grid-cols-2" : ""
        }`}
      >
        {groups.map((group, groupIndex) => (
          <div
            key={`${group.title}-${groupIndex}`}
            className={`overflow-hidden rounded-2xl border border-line bg-surface shadow-soft ${
              // An odd last card takes the whole row instead of leaving a gap
              paired && groups.length % 2 && groupIndex === groups.length - 1
                ? "@4xl:col-span-2"
                : ""
            }`}
          >
            <table className="w-full table-fixed border-collapse text-left text-sm">
              <caption className="border-b border-line bg-linear-to-r from-primary/10 to-transparent px-4 py-3.5 text-left @xl:px-5">
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-5 w-1 shrink-0 rounded-full bg-primary"
                  />
                  <span className="font-display text-base font-semibold text-ink">
                    {group.title || "Specifications"}
                  </span>
                </span>
              </caption>

              <tbody className="divide-y divide-line">
                {group.items.map((item, itemIndex) => (
                  <tr
                    key={`${item.label}-${itemIndex}`}
                    className="transition-colors even:bg-canvas/50 hover:bg-primary/5"
                  >
                    <th
                      scope="row"
                      className="w-2/5 break-words border-r border-line bg-canvas/70 px-4 py-3 align-top text-[13px] font-medium leading-5 text-muted @xl:w-1/3 @xl:px-5 @xl:py-3.5 @xl:text-sm"
                    >
                      {item.label}
                    </th>
                    <td className="whitespace-pre-line break-words px-4 py-3 align-top font-medium leading-5 text-ink @xl:px-5 @xl:py-3.5">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
