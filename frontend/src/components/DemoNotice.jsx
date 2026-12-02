export default function DemoNotice({ visible }) {
  if (!visible) return null;
  return (
    <div className="demo-notice" role="status">
      <span className="demo-notice-dot" aria-hidden="true" />
      Demo storefront <span className="demo-notice-separator">·</span> Sample products shown; connect MongoDB to enable accounts, orders, and message submissions.
    </div>
  );
}
