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

export function ProductDetailsSpecifications({ groups, className = "" }) {
  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      {groups.map((group, groupIndex) => (
        <section key={`${group.title}-${groupIndex}`}>
          {group.title && (
            <h3 className="mb-3 text-base font-semibold text-ink">
              {group.title}
            </h3>
          )}

          <dl className="overflow-hidden rounded-xl border border-line/[0.08] divide-y divide-line/[0.08]">
            {group.items.map((item, itemIndex) => (
              <div
                key={`${item.label}-${itemIndex}`}
                className="grid grid-cols-1 gap-1 px-4 py-3 text-sm sm:grid-cols-3 sm:gap-4"
              >
                <dt className="font-medium text-muted">{item.label}</dt>
                <dd className="break-words text-ink sm:col-span-2">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
