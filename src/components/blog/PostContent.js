/**
 * Renders a blog post's content blocks (heading / paragraph / list).
 * Keeps src/data/blogPosts.js as plain data — no markdown/MDX parser
 * dependency needed for a handful of posts.
 */
export default function PostContent({ blocks }) {
  return (
    <div className="space-y-md">
      {blocks.map((block, i) => {
        if (block.type === "heading") {
          return (
            <h2
              key={i}
              className="font-heading font-bold text-2xl text-text-primary mt-lg mb-xs"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={i} className="space-y-xs pl-md">
              {block.items.map((item, j) => (
                <li
                  key={j}
                  className="flex items-start gap-sm text-text-secondary text-base leading-relaxed"
                >
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="text-text-secondary text-base leading-relaxed">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}