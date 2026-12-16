// Re-mounts on every navigation, which replays the page fade. Opacity only,
// so sticky and fixed elements inside keep working.
export default function Template({ children }) {
  return <div className="page-enter flex flex-1 flex-col">{children}</div>;
}
